<?php
    // Get the requested URL path
    $request = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);


    // Routers
    switch ($request) {
        case '/':
        case '/home':
            require 'frontend/public/html/index.html';
            break;
        case '/services':
            require 'frontend/public/html/services.html';
            break;
        case '/contacts':
            require 'frontend/public/html/contacts.html';
            break;
        case '/appointments':
            require 'frontend/public/html/appointment.html';
            break;
        case '/login':
            require 'frontend/public/html/login.html';
            break;
        case '/register':
            require 'frontend/public/html/register.html';
            break;
        default:
            http_response_code(404);
            require 'frontend/public/html/404.html';
            break;
    }
?>