REVOKE ALL PRIVILEGES ON dvba.* FROM 'dvbank_app'@'%';
GRANT SELECT, INSERT, UPDATE, DELETE ON dvba.* TO 'dvbank_app'@'%';
