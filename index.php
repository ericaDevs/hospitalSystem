<?php
    // $scriptName = str_replace('\\', '/', $_SERVER['SCRIPT_NAME'] ?? '/index.php');
    // $basePath = rtrim(str_replace('\\', '/', dirname($scriptName)), '/');

    // $requestPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
    // if (!is_string($requestPath) || $requestPath === '') {
    //     $requestPath = '/';
    // }

    // if ($basePath !== '' && ($requestPath === $basePath || strpos($requestPath, $basePath . '/') === 0)) {
    //     $requestPath = substr($requestPath, strlen($basePath));
    // }

    // if (strpos($requestPath, '/index.php') === 0) {
    //     $requestPath = substr($requestPath, strlen('/index.php'));
    // }

    // $route = '/' . trim($requestPath, '/');
    // $routes = [
    //     '/' => 'index.html',
    //     '/home' => 'index.html',
    //     '/services' => 'services.html',
    //     '/contacts' => 'contacts.html',
    //     '/appointment' => 'appointment.html',
    //     '/appointments' => 'appointment.html',
    //     '/login' => 'login.html',
    //     '/register' => 'register.html',
    // ];

    // $notFound = !array_key_exists($route, $routes);
    // if ($notFound) {
    //     http_response_code(404);
    //     $page = '404.html';
    // } else {
    //     $page = $routes[$route];
    // }

    // $pagePath = __DIR__ . '/frontend/public/html/' . $page;
    // ob_start();
    // require $pagePath;
    // $html = ob_get_clean();

    // $headTagFound = preg_match('/<head\b[^>]*>/i', $html, $headMatches, PREG_OFFSET_CAPTURE);
    // if ($headTagFound === 1) {
    //     $baseHref = htmlspecialchars($basePath . '/frontend/public/html/', ENT_QUOTES, 'UTF-8');
    //     $headTag = $headMatches[0][0];
    //     $insertAt = $headMatches[0][1] + strlen($headTag);
    //     $html = substr_replace($html, "\n    <base href=\"" . $baseHref . "\">", $insertAt, 0);
    // }

    // echo $html;
?>