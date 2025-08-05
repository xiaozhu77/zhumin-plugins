<?php

/**
 * Plugin Name:       Udemy Plus
 * Plugin URI:        https://Udemy.com
 * Description:       A plugin for adding blocks to a theme.
 * Version:           1.0.0
 * Requires at least: 5.9
 * Requires PHP:      7.2
 * Author:            zhimin9911
 * Author URI:        https://Udemy.com
 * Text Domain:       udemy-plus
 * Text Domain:       /languages
 */

// 安全检查 - 必须在最前面
if (!function_exists('add_action')) {
    echo "Seems like you stumbled here by accident.😀";
    exit;
}

// Setup 
define('UP_PLUGIN_DIR', plugin_dir_path(__FILE__));

//Includes
$rootFiles = glob(UP_PLUGIN_DIR . 'includes/*.php');
$subdirectoryFiles = glob(UP_PLUGIN_DIR . 'includes/**/*.php');
$allFiles = array_merge($rootFiles, $subdirectoryFiles);

foreach ($allFiles as $filename) {
    include_once($filename);
}

//Hooks
add_action('init', 'up_register_blocks');
add_action('rest_api_init', 'up_rest_api_init');
add_action('wp_enqueue_scripts', 'up_enqueue_scripts');
