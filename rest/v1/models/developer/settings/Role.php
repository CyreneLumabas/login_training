<?php

class Role
{
    public $settings_role_aid;
    public $settings_role_is_active;
    public $settings_role_name;
    public $settings_role_code;
    public $settings_role_description;
    public $settings_role_created;
    public $settings_role_updated;

    public $column_start;
    public $column_total;

    public $connection;
    public $lastInsertedId;
    public $tblRole;

    public function __construct($db)
    {
        $this->connection = $db;
        $this->tblRole = "backend_trainig_setting_role";
    }

    // read all
    public function readAll()
    {
        try {
            $sql = "select * ";
            $sql .= "from {$this->tblRole} ";
            $sql .= "order by settings_role_is_active desc, ";
            $sql .= "settings_role_name asc ";
            $query = $this->connection->query($sql);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }

    // read all
    public function readLimit()
    {
        try {
            $sql = "select * ";
            $sql .= "from {$this->tblRole} ";
            $sql .= "order by settings_role_is_active desc, ";
            $sql .= "settings_role_name asc ";
            $sql .= "limit :start ";
            $sql .= ":total ";
            $query = $this->connection->prepare($sql);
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
