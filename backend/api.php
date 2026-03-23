<?php
// api.php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

// ===== 配置 =====
$wordpress_api = "http://localhost/wp-json/wp/v2";

// ===== 获取请求路径 =====
$action = isset($_GET['action']) ? $_GET['action'] : '';

// ===== 工具函数 =====
function request($url) {
    $response = file_get_contents($url);
    return json_decode($response, true);
}

// ===== 路由处理 =====
switch ($action) {

    // 获取文章列表
    case "posts":
        $data = request($wordpress_api . "/posts");
        echo json_encode($data);
        break;

    // 获取文章详情
    case "post":
        $id = $_GET['id'] ?? 0;
        $data = request($wordpress_api . "/posts/" . $id);
        echo json_encode($data);
        break;

    // 模拟留言（假接口）
    case "contact":
        $name = $_POST['name'] ?? '';
        $email = $_POST['email'] ?? '';
        $message = $_POST['message'] ?? '';

        echo json_encode([
            "status" => "success",
            "msg" => "留言已提交（演示）",
            "data" => [
                "name" => $name,
                "email" => $email
            ]
        ]);
        break;

    default:
        echo json_encode([
            "error" => "invalid action"
        ]);
}