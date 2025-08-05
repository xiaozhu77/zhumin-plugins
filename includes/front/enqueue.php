<?php

function up_enqueue_scripts()
{
    $authURLs = json_encode([
        'signup' => esc_url_raw(rest_url('up/v1/signup')),
        'signin' => esc_url_raw(rest_url('up/v1/signin'))
        //rest_url('up/v1/signup')生成 WordPress REST API 的一个接口地址，比如 https://你的站点/wp-json/up/v1/signup
        //json_encode(...)把 PHP 数组转成 JSON 字符串，方便在 JS 里直接用。
        //esc_url_raw(...)对 URL 进行安全处理，防止恶意注入。
    ]);

    wp_add_inline_script(
        'udemy-plus-auth-modal-view-script',
        "const up_auth_rest = {$authURLs}",
        'before'
    );
}
