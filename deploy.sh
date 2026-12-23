yarn run build
pm2 delete "centerpty-react" || true
pm2 start yarn --name "centerpty-react" -- start
pm2 save
