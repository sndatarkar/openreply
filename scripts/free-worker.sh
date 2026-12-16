#!/bin/sh
# Run the DM worker as a free Render web service, because Render has no free
# background workers. A web service has to answer HTTP, so a one-line server
# replies "ok" next to the worker. An uptime monitor calls it every 5 minutes,
# since Render stops a free service after 15 minutes without a request. Jobs
# wait in Redis while the worker is down, so a restart only delays DMs.
node -e "require('http').createServer((q, r) => r.end('ok')).listen(process.env.PORT)" &
exec npm run worker
