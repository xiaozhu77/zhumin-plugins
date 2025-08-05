<?php

function up_rest_api_signup_handler($request)
{
    $response = ['status' => 1];
    $params = $request->get_json_params();

    if (
        !isset($params['email'], $params['username'], $params['password']) ||
        empty($params['email']) ||
        empty($params['username']) ||
        empty($params['password'])
    ) {
        return $response;
    }

    $email = sanitize_email($params['email']);
    //sanitize_email是 WordPress 提供的一个内置函数，用于清洗并验证电子邮箱地址，确保其格式合法、去除非法字符，提升安全性。
    $username = sanitize_text_field($params['username']);
    //sanitize_text_field() 是 WordPress 中非常常用的一个安全函数，用于对用户提交的文本进行清洗、过滤和防止 XSS 攻击。
    $password = sanitize_text_field($params['password']);


    //username_exists() 是 WordPress 的一个内置函数，用来判断用户名是否已存在于数据库中，常用于注册用户前的校验逻辑。
    if (
        username_exists($username) ||
        !is_email($email) ||
        email_exists($email)
    ) {
        return $response;
    }

    $user_id = wp_insert_user([
        'user_login' => $username,
        'user_email' => $email,
        'user_pass'  => $password,
    ]);
    //wp_insert_user() 是 WordPress 中用于新增或更新用户的核心函数，是自定义注册功能的首选。



    if (is_wp_error($user_id)) {
        return new WP_REST_Response([
            'status' => 1,
            'message' => '注册失败：' . $user_id->get_error_message(),
        ], 500);
    }

    // ✅ 注册成功后执行登录
    $user = get_user_by('id', $user_id);
    //get_user_by() 是 WordPress 提供的一个函数，用于根据指定字段查找用户信息，是用户登录、验证、权限控制中常用的函数之一。



    wp_new_user_notification($user_id, null, 'user'); //wp_new_user_notification() 是 WordPress 用来在用户注册后发送邮件通知的函数
    wp_set_current_user($user_id); //wp_set_current_user() 是 WordPress 的核心函数之一，用于手动设置当前登录用户，通常在你自定义登录流程（比如 API 登录、自动登录）时使用。
    wp_set_auth_cookie($user_id, true); //wp_set_auth_cookie() 是 WordPress 用于设置用户登录状态 Cookie 的函数，也就是让浏览器“记住你已登录”。
    do_action('wp_login', $user->user_login, $user);

    // 返回登录成功状态
    return new WP_REST_Response([
        'status' => 2,
        'message' => '注册并登录成功',
    ], 200);
}
