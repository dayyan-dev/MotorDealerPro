<?php

namespace App\Repositories;

use App\Models\Setting;

class SettingRepository extends BaseRepository
{
    public function __construct(Setting $model)
    {
        parent::__construct($model);
    }

    public function getByKey(string $key): ?Setting
    {
        return $this->model::where('key', $key)->first();
    }

    public function getValue(string $key, $default = null)
    {
        $setting = $this->getByKey($key);

        return $setting ? $setting->value : $default;
    }

    public function set(string $key, $value, string $type = 'string'): Setting
    {
        $setting = $this->getByKey($key) ?? $this->create(['key' => $key, 'type' => $type]);

        $setting->update(['value' => $value]);

        return $setting;
    }

    public function allAsArray(): array
    {
        return $this->model::pluck('value', 'key')->toArray();
    }
}
