<?php

function up_rest_api_signin_handler($request)
{
    $response = ['status' => 1, 'message' => 'Invalid login info'];

    $params = $request->get_json_params();

    // 参数检查
    if (
        !isset($params['user_login'], $params['password']) ||
        empty($params['user_login']) ||
        empty($params['password'])
    ) {
        $response['message'] = '用户名或密码不能为空';
        return new WP_REST_Response($response, 400);
    }

    // 处理邮箱或用户名登录
    $login_input = sanitize_text_field($params['user_login']);
    $password = sanitize_text_field($params['password']);

    // 如果输入的是邮箱，则先查出用户名
    if (is_email($login_input)) {
        $user_obj = get_user_by('email', $login_input);
        if (!$user_obj) {
            $response['message'] = '该邮箱未注册';
            return new WP_REST_Response($response, 401);
        }
        $login_input = $user_obj->user_login;
    }

    // 尝试登录
    $user = wp_signon([
        'user_login'    => $login_input,
        'user_password' => $password,
        'remember'      => true,
    ]);

    if (is_wp_error($user)) {
        $response['message'] = $user->get_error_message();
        return new WP_REST_Response($response, 401);
    }

    // 登录成功
    $response['status'] = 2;
    $response['message'] = '登录成功';
    $response['user'] = [
        'ID'            => $user->ID,
        'user_login'    => $user->user_login,
        'display_name'  => $user->display_name,
        'user_email'    => $user->user_email,
    ];

    return new WP_REST_Response($response, 200);
}
