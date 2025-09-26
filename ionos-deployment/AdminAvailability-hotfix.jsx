// HOTFIX: Change these lines in AdminAvailability.jsx if .htaccess routing doesn't work

// Line 68: Change from routed URL to direct PHP file
const response = await fetch(`${BACKEND_URL}/api/admin-blocked-slots.php?date=${date}`);

// Line 88: Change from routed URL to direct PHP file  
const response = await fetch(`${BACKEND_URL}/api/admin-blocked-slots.php`);

// Line 195: Change services URL
const response = await fetch(`${BACKEND_URL}/api/admin-services.php`);

// Line 220: Change services update URL
const response = await fetch(`${BACKEND_URL}/api/admin-services.php`, {

// Line 252: Change services create URL  
const response = await fetch(`${BACKEND_URL}/api/admin-services.php`, {

// Line 282: Change services delete URL
const response = await fetch(`${BACKEND_URL}/api/admin-services.php`, {

// Line 309: Change area price URL
const response = await fetch(`${BACKEND_URL}/api/admin-services.php`, {