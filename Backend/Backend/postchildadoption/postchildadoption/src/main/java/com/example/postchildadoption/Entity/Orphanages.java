package com.example.postchildadoption.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Orphanages
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer orphanageid;
    private String name;
    private String address;
    private String phoneno;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photos;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String logo;

    public Orphanages()
    {
    }

    public Orphanages(Integer orphanageid, String name, String address, String phoneno, String photos, String logo, List<Orphanagestaffs> orphanagestaffs1, List<Childsdetails> childsdetails1, List<Govtstaffsreport> govtstaffsreport3) {
        this.orphanageid = orphanageid;
        this.name = name;
        this.address = address;
        this.phoneno = phoneno;
        this.photos = photos;
        this.logo = logo;
        this.orphanagestaffs1 = orphanagestaffs1;
        this.childsdetails1 = childsdetails1;
        this.govtstaffsreport3 = govtstaffsreport3;
    }

    public Integer getOrphanageid() {
        return orphanageid;
    }

    public void setOrphanageid(Integer orphanageid) {
        this.orphanageid = orphanageid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }

    public String getPhotos() {
        return photos;
    }

    public void setPhotos(String photos) {
        this.photos = photos;
    }

    public String getLogo() {
        return logo;
    }

    public void setLogo(String logo) {
        this.logo = logo;
    }

    public List<Orphanagestaffs> getOrphanagestaffs1() {
        return orphanagestaffs1;
    }

    public void setOrphanagestaffs1(List<Orphanagestaffs> orphanagestaffs1) {
        this.orphanagestaffs1 = orphanagestaffs1;
    }

    public List<Childsdetails> getChildsdetails1() {
        return childsdetails1;
    }

    public void setChildsdetails1(List<Childsdetails> childsdetails1) {
        this.childsdetails1 = childsdetails1;
    }

    public List<Govtstaffsreport> getGovtstaffsreport3() {
        return govtstaffsreport3;
    }

    public void setGovtstaffsreport3(List<Govtstaffsreport> govtstaffsreport3) {
        this.govtstaffsreport3 = govtstaffsreport3;
    }

    @OneToMany(mappedBy = "orphanages1")
    @JsonIgnore
    private List<Orphanagestaffs> orphanagestaffs1;

    @OneToMany(mappedBy = "orphanages2")
    @JsonIgnore
    private List<Childsdetails> childsdetails1;

    @OneToMany(mappedBy = "orphanages3")
    @JsonIgnore
    private List<Govtstaffsreport> govtstaffsreport3;
}
