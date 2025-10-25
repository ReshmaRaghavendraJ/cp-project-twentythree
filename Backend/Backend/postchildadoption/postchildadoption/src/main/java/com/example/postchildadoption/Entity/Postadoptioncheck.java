package com.example.postchildadoption.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter

public class Postadoptioncheck
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer checkid;
    private String status;
    private String remarks;

    public Postadoptioncheck()
    {
    }

    public Postadoptioncheck(Integer checkid, String status, String remarks, Childsdetails childsdetails3) {
        this.checkid = checkid;
        this.status = status;
        this.remarks = remarks;
        this.childsdetails3 = childsdetails3;
    }

    public Integer getCheckid() {
        return checkid;
    }

    public void setCheckid(Integer checkid) {
        this.checkid = checkid;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }

    public Childsdetails getChildsdetails3() {
        return childsdetails3;
    }

    public void setChildsdetails3(Childsdetails childsdetails3) {
        this.childsdetails3 = childsdetails3;
    }

    @ManyToOne
    @JoinColumn(name="childid")
    private Childsdetails childsdetails3;

}
