<?php

return [
    'sms' => [
        'settings_retrieved' => 'SMS configuration retrieved',
        'settings_updated' => 'SMS configuration updated',
        'sent' => 'SMS sent',
        'test_sent' => 'Test SMS sent',
        'logs_retrieved' => 'SMS log retrieved',
    ],

    'demo' => [
        'status_retrieved' => 'Demo mode status retrieved',
        'enabled' => 'Demo mode enabled',
        'disabled' => 'Demo mode disabled',
        'disabled_error' => 'Demo mode is disabled.',
        'no_account' => 'No demo account available for this role.',
        'logged_in' => 'Signed in as demo',
        'no_tenant' => 'No demo tenant.',
    ],

    'billing' => [
        'packs_retrieved' => 'Packs list retrieved',
        'subscription_retrieved' => 'Current subscription retrieved',
    ],

    'payments' => [
        'initiated' => 'Payment initiated',
        'history_retrieved' => 'Payment history retrieved',
        'retrieved' => 'Payments retrieved',
        'canceled' => 'Payment request canceled',
        'demo_disabled' => 'Real payments are disabled on the demo tenant.',
        'period_mismatch' => 'The billing period does not match the selected plan.',
        'technical_error' => 'The payment could not be started because of a technical error. Please try again in a few minutes.',
        'gateway_unavailable' => 'Online payment is temporarily unavailable. Please try again later.',
        'already_pending' => 'A payment is already awaiting confirmation on your phone. Confirm it or cancel it before starting a new one.',
    ],

    'tenants' => [
        'list' => 'Tenants list retrieved',
        'created' => 'Tenant created',
        'retrieved' => 'Tenant retrieved',
        'updated' => 'Tenant updated',
        'suspended' => 'Tenant suspended',
        'reactivated' => 'Tenant reactivated',
        'demo_not_deletable' => 'The demo tenant cannot be deleted.',
        'deleted' => 'Tenant deleted',
    ],

    'audit_logs' => [
        'retrieved' => 'Audit log retrieved',
    ],

    'features' => [
        'list' => 'Features list retrieved',
        'updated' => 'Feature updated',
    ],

    'packs' => [
        'list' => 'Packs list retrieved',
        'created' => 'Pack created',
        'updated' => 'Pack updated',
        'in_use' => 'This pack is used by subscriptions.',
        'deleted' => 'Pack deleted',
    ],

    'payment_gateway' => [
        'retrieved' => 'Payment gateway retrieved',
        'updated' => 'Payment gateway updated',
        'missing' => 'No PayMe configuration saved.',
        'invalid_endpoint' => 'Enter the API base address (e.g. https://console-v2.mamonipay.me/api), never the documentation address nor a version suffix (/v1).',
    ],

    'mail_settings' => [
        'retrieved' => 'Email configuration retrieved',
        'updated' => 'Email configuration updated',
        'missing' => 'No email configuration saved.',
        'test_subject' => ':app test email',
        'test_body' => 'This email confirms that :app can send emails (password reset links).',
        'test_sent' => 'Test email sent to :to.',
        'test_failed' => 'The email configuration test failed.',
    ],

    'onboarding' => [
        'registered' => 'Registration successful',
    ],

    'impersonation' => [
        'started' => 'Impersonation started',
        'forbidden_target' => 'Only a school account (not a super-admin) can be impersonated.',
        'none_active' => 'No impersonation active.',
        'admin_not_found' => 'Administrator account not found.',
        'stopped' => 'Impersonation stopped',
    ],

    'tenant' => [
        'not_found' => 'No tenant associated with this account.',
    ],
];
