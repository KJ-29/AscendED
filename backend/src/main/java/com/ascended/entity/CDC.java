package com.ascended.entity;

import jakarta.persistence.*;

@Entity
@Table(name="cdc")
public class CDC {


    @Id
    @Column(name="cdc_id")
    private String cdcId;


    @Column(nullable=false)
    private String password;



    public CDC(){

    }


    public String getCdcId() {
        return cdcId;
    }


    public void setCdcId(String cdcId) {
        this.cdcId = cdcId;
    }


    public String getPassword() {
        return password;
    }


    public void setPassword(String password) {
        this.password = password;
    }

}