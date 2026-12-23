import toast from "react-hot-toast";
import { t } from "i18next";
import Router from "next/router";

export const handleTokenExpire = (item, status) => {
  if (status === 401) {
    if (window.localStorage.getItem("token")) {
      toast.error(t("Your account is inactive or Your token has been expired"));
      window?.localStorage.removeItem("token");
      Router.push("/home", undefined, { shallow: true });
    }
  } else {
    const message = typeof item?.message === "string" ? item.message : undefined;
    if (message) toast.error(message, { id: "error" });
  }
};

const extractErrorMessages = (errors) => {
  if (Array.isArray(errors)) {
    return errors
      .map((item) =>
        typeof item?.message === "string"
          ? item.message
          : typeof item === "string"
            ? item
            : undefined
      )
      .filter((value) => typeof value === "string" && value);
  }
  if (errors && typeof errors === "object") {
    // Laravel validator bag: { field: ["message", ...] }
    const messages = Object.values(errors)
      .flat()
      .filter((value) => typeof value === "string" && value);
    if (messages.length === 0 && typeof errors?.message === "string") {
      return [errors.message];
    }
    return messages;
  }
  if (typeof errors === "string" && errors) {
    return [errors];
  }
  return [];
};

// Gate 6 (Step 2): a guest (no-token) 401 from a BACKGROUND cart/reels
// request stays silent — browsing must not pop "Unauthorized" toasts for
// unauthenticated cart/reels refreshes. The request URL in the Axios
// config is the existing signal that separates these from sign-in:
// sign-in posts to /auth/login, which never matches below, so sign-in
// errors stay visible exactly as in Gate 5. A token-present 401 is
// never silenced here: it still expires once via the expiry path.
const isBackgroundGuest401 = (error, status, hadToken) => {
  if (status !== 401 || hadToken) return false;
  const url = typeof error?.config?.url === "string" ? error.config.url : "";
  return (
    url.includes("customer/cart/get-all") ||
    url.includes("customer/cart/list") ||
    url.includes("customer/reels/")
  );
};

export const onErrorResponse = (error) => {
  const errors = error?.response?.data?.errors;
  const status = error?.response?.status;
  // Snapshot token presence ONCE per response, before any item can
  // remove it. Never re-check per item.
  const hadToken =
    typeof window !== "undefined" && !!window.localStorage?.getItem("token");
  if (isBackgroundGuest401(error, status, hadToken)) {
    return;
  }
  // Normalise errors to server strings FIRST (array / validator bag / string).
  const messages = extractErrorMessages(errors);
  if (status === 401 && hadToken) {
    // Expire ONCE per response, then return: no per-item calls, no
    // fallthrough toasts after the token is removed.
    handleTokenExpire({ message: undefined }, 401);
    return;
  }
  // Non-401, or guest 401 (no token at response start): deliberate
  // `undefined` status so the else branch toasts the SERVER message.
  // A guest 401 is therefore never silent (except background cart/reels,
  // handled above).
  messages.forEach((message) => handleTokenExpire({ message }, undefined));
};

export const onSingleErrorResponse = (error) => {
  const errors = error?.response?.data?.errors;
  const status = error?.response?.status;
  const hadToken =
    typeof window !== "undefined" && !!window.localStorage?.getItem("token");
  if (isBackgroundGuest401(error, status, hadToken)) {
    return;
  }
  if (Array.isArray(errors) && errors.length > 0) {
    // Delegation stays: onErrorResponse re-snapshots before any expiry
    // (nothing has removed the token yet), so expiry is still once.
    return onErrorResponse(error);
  }
  if (errors && typeof errors === "object") {
    // Gate 6 (Step 1): field-keyed errors (Laravel validator bag) must
    // reach the user through onSingle too, not fall through silently.
    // Delegate when the bag has extractable string messages; an empty
    // bag falls through to the top-level message / friendly fallback.
    if (extractErrorMessages(errors).length > 0) {
      return onErrorResponse(error);
    }
  }
  const rawMessage = error?.response?.data?.message;
  const message =
    typeof rawMessage === "string" && rawMessage.trim()
      ? rawMessage
      : typeof errors === "string"
        ? errors
        : undefined;
  if (status === 401 && hadToken) {
    // Expire once and return WITHOUT also toasting the server message.
    handleTokenExpire({ message: undefined }, 401);
    return;
  }
  // Exactly ONE toast path for a guest 401 / non-401 server message:
  // handleTokenExpire's else branch. Do NOT also toast.error(message)
  // here, or the same message would show twice. Never pass the whole
  // Axios error: its `.message` is the generic client text (e.g.
  // "Request failed with status code 401" / "Network Error"). Pass only
  // the extracted server-message shape `{ message }`.
  // Gate 6 (Step 1): network failures (no response) and message-less
  // failures get the existing translated fallback key instead of
  // silence — never the raw/generic Axios text.
  const finalMessage = message || t("Something went wrong");
  handleTokenExpire({ message: finalMessage }, undefined);
};
