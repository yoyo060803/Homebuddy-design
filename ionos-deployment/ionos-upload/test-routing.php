<?php
/**
 * Test Routing Script
 * Upload to web root to test if .htaccess routing is working
 * Access: https://myhomebuddy.ca/test-routing.php
 */

header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html>
<head>
    <title>HomeBuddy Routing Test</title>
    <style>
        body { font-family: Arial; padding: 20px; background: #f5f5f5; }
        .test { background: white; padding: 20px; margin: 10px 0; border-radius: 8px; border-left: 4px solid #ccc; }
        .success { border-left-color: #4CAF50; }
        .error { border-left-color: #f44336; }
        .warning { border-left-color: #ff9800; }
        h1 { color: #333; }
        pre { background: #f9f9f9; padding: 10px; overflow-x: auto; }
        button { background: #4CAF50; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; margin: 5px; }
        button:hover { background: #45a049; }
        #results { margin-top: 20px; }
    </style>
</head>
<body>
    <h1>🧪 HomeBuddy Routing Test</h1>
    <p>This script tests if your .htaccess routing is configured correctly.</p>

    <div class="test">
        <h3>✅ PHP is Working</h3>
        <p>PHP Version: <strong><?php echo phpversion(); ?></strong></p>
        <p>Server: <strong><?php echo $_SERVER['SERVER_NAME']; ?></strong></p>
    </div>

    <div class="test <?php echo file_exists('.htaccess') ? 'success' : 'error'; ?>">
        <h3><?php echo file_exists('.htaccess') ? '✅' : '❌'; ?> Root .htaccess</h3>
        <p>Status: <strong><?php echo file_exists('.htaccess') ? 'Found' : 'NOT FOUND'; ?></strong></p>
        <?php if (file_exists('.htaccess')): ?>
            <p>Size: <?php echo filesize('.htaccess'); ?> bytes</p>
            <p>Last Modified: <?php echo date('Y-m-d H:i:s', filemtime('.htaccess')); ?></p>
        <?php else: ?>
            <p style="color: red;">⚠️ You need to upload .htaccess to web root!</p>
        <?php endif; ?>
    </div>

    <div class="test <?php echo is_dir('api') ? 'success' : 'error'; ?>">
        <h3><?php echo is_dir('api') ? '✅' : '❌'; ?> /api/ Folder</h3>
        <p>Status: <strong><?php echo is_dir('api') ? 'Found' : 'NOT FOUND'; ?></strong></p>
        <?php if (is_dir('api')): ?>
            <?php if (file_exists('api/.htaccess')): ?>
                <p style="color: green;">✅ /api/.htaccess exists</p>
            <?php else: ?>
                <p style="color: red;">❌ /api/.htaccess NOT FOUND - Upload it!</p>
            <?php endif; ?>
            
            <p>PHP files in /api/:</p>
            <ul>
                <?php
                $files = glob('api/*.php');
                foreach ($files as $file) {
                    echo '<li>' . basename($file) . '</li>';
                }
                ?>
            </ul>
        <?php endif; ?>
    </div>

    <div class="test">
        <h3>🧪 API Endpoint Tests</h3>
        <p>Click buttons to test if API routing works:</p>
        
        <button onclick="testEndpoint('/api/admin-services.php')">Test Direct PHP</button>
        <button onclick="testEndpoint('/admin/services')">Test Clean URL</button>
        <button onclick="testEndpoint('/api/test-api.php')">Test API</button>
        
        <div id="results"></div>
    </div>

    <div class="test warning">
        <h3>📋 Checklist</h3>
        <p>For routing to work, you need:</p>
        <ol>
            <li>✅ Root .htaccess in web root (where this file is)</li>
            <li>✅ /api/.htaccess in the api folder</li>
            <li>✅ PHP files in /api/ folder</li>
            <li>✅ mod_rewrite enabled (contact IONOS if issues)</li>
        </ol>
    </div>

    <script>
        async function testEndpoint(url) {
            const resultsDiv = document.getElementById('results');
            resultsDiv.innerHTML = '<p>Testing: <strong>' + url + '</strong>...</p>';
            
            try {
                const response = await fetch(url);
                const contentType = response.headers.get('content-type');
                const text = await response.text();
                
                let resultClass = 'success';
                let resultIcon = '✅';
                let resultMessage = '';
                
                if (response.status === 200) {
                    if (contentType && contentType.includes('application/json')) {
                        resultMessage = 'SUCCESS! Returned JSON';
                    } else if (text.includes('<!DOCTYPE')) {
                        resultClass = 'error';
                        resultIcon = '❌';
                        resultMessage = 'ERROR! Returned HTML (should be JSON). .htaccess not working!';
                    } else {
                        resultMessage = 'Response received';
                    }
                } else if (response.status === 404) {
                    resultClass = 'error';
                    resultIcon = '❌';
                    resultMessage = 'ERROR 404! File not found or routing not working';
                } else {
                    resultClass = 'warning';
                    resultIcon = '⚠️';
                    resultMessage = 'Status: ' + response.status;
                }
                
                resultsDiv.innerHTML = `
                    <div class="test ${resultClass}">
                        <h4>${resultIcon} ${resultMessage}</h4>
                        <p><strong>URL:</strong> ${url}</p>
                        <p><strong>Status:</strong> ${response.status}</p>
                        <p><strong>Content-Type:</strong> ${contentType || 'not set'}</p>
                        <details>
                            <summary>Response Preview (first 500 chars)</summary>
                            <pre>${text.substring(0, 500)}</pre>
                        </details>
                    </div>
                `;
            } catch (error) {
                resultsDiv.innerHTML = `
                    <div class="test error">
                        <h4>❌ Error</h4>
                        <p>${error.message}</p>
                    </div>
                `;
            }
        }
    </script>
</body>
</html>
