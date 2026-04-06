    <?php

    class Role{
        public $setting_role_aid;
        public $setting_role_is_active;
        public $setting_role_name;
        public $setting_role_code;
        public $setting_role_description;
        public $setting_role_created;
        public $setting_role_updated;


        public $column_start;
        public $column_total;

        public $connection;
        public $lastInsertedId;
        public $tblRole; //tbl = table role

        public function __construct($db)
        {
            $this->connection = $db;
            $this->tblRole = "backend_training_setting_role";
        }

        // read all

          public function readAll()
    {
        try {
            $sql = "select * ";
            $sql .= "from {$this->tblRole} ";
            $sql .= "order by setting_role_is_active desc, ";
            $sql .= "setting_role_name asc ";
            $query = $this->connection->query($sql);
        } catch (PDOException $ex) {
            $query = false;
        }
        return $query;
    }
    
               // read all

        public function readLimit()
        {
            try{
                $sql = "select * "
                $sql .= "from {$this->tblRole} ";
                $sql .= " order by setting_role_is_active desc, ";
                $sql .= "setting_role_name asc ";
                $sql .= "limit :start ";
                $sql .= ":total " ;
                $query = $this->connection->prepare($sql);
                $query->execute([
                    "start" => $this->column_start = 1,
                    "total" => $this->column_total,
                ]);
            }
            // same as if else, then catch the error and return false
            // return the ex to know what error is it
            catch(PDOException $ex){
                $query = false;
            }
            return $query;
        }
    }