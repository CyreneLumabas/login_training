<?php

class Role
{
    public $setting_role_aid;
    public $setting_role_name;
    public $setting_role_code;
    public $setting_role_is_active;
    public $setting_role_description;
    public $setting_role_created;
    public $setting_role_updated;

    public $column_start;
    public $column_total;

    public $connection;
    public $lastInsertedId;
    public $tblRole;

    public function __construct($db)
    {
        $this->connection = $db;
        $this->tblRole = "viter_backend_training_settings_role";
    }

    // read all the role
    public function readAll()
    {
        try {
            $sql = "select * ";
            $sql .= "from {$this->tblRole} ";
            $sql .= "order by setting_role_is_active desc,  ";
            $sql .= "setting_role_name asc ";
            $query = $this->connection->query($sql);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // this is with limit reading
    public function readLimit()
    {
        try {
            $sql = "select * ";
            $sql .= "from {$this->tblRole} ";
            $sql .= "order by setting_role_is_active desc, ";
            $sql .= "setting_role_name asc ";
            $sql .= "limit :start ";
            $sql .= ":total ";
            $query = $this->connection->query($sql);
            $query->execute([
                "start" => $this->column_start - 1,
                "total" => $this->column_total,
            ]);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }
}
