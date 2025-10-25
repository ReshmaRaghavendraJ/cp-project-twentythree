package com.example.postchildadoption.Entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter

public class Childsdetails
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer childid;
    private String childname;
    private String gender;
    private Integer age;
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm",timezone = "Asia/Kolkata")
    private LocalDateTime dateofbirth;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photo;
    private String adoptedfather;
    private String adoptedmother;
    private String address;
    private String emailid;
    private String phoneno;
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm",timezone = "Asia/Kolkata")
    private LocalDateTime adopteddate;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String fatherphoto;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String motherphoto;
    private String height;
    private String weight;

    public Childsdetails()
    {
    }

    public Childsdetails(Integer childid, String childname, String gender, Integer age, LocalDateTime dateofbirth, String photo, String adoptedfather, String adoptedmother, String address, String emailid, String phoneno, LocalDateTime adopteddate, String fatherphoto, String motherphoto, String height, String weight, Orphanages orphanages2, List<Govtstaffsreport> govtstaffsreport1, List<Postadoptioncheck> postadoptionchecks1) {
        this.childid = childid;
        this.childname = childname;
        this.gender = gender;
        this.age = age;
        this.dateofbirth = dateofbirth;
        this.photo = photo;
        this.adoptedfather = adoptedfather;
        this.adoptedmother = adoptedmother;
        this.address = address;
        this.emailid = emailid;
        this.phoneno = phoneno;
        this.adopteddate = adopteddate;
        this.fatherphoto = fatherphoto;
        this.motherphoto = motherphoto;
        this.height = height;
        this.weight = weight;
        this.orphanages2 = orphanages2;
        this.govtstaffsreport1 = govtstaffsreport1;
        this.postadoptionchecks1 = postadoptionchecks1;
    }

    public Integer getChildid() {
        return childid;
    }

    public void setChildid(Integer childid) {
        this.childid = childid;
    }

    public String getChildname() {
        return childname;
    }

    public void setChildname(String childname) {
        this.childname = childname;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public LocalDateTime getDateofbirth() {
        return dateofbirth;
    }

    public void setDateofbirth(LocalDateTime dateofbirth) {
        this.dateofbirth = dateofbirth;
    }

    public String getPhoto() {
        return photo;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }

    public String getAdoptedfather() {
        return adoptedfather;
    }

    public void setAdoptedfather(String adoptedfather) {
        this.adoptedfather = adoptedfather;
    }

    public String getAdoptedmother() {
        return adoptedmother;
    }

    public void setAdoptedmother(String adoptedmother) {
        this.adoptedmother = adoptedmother;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }

    public LocalDateTime getAdopteddate() {
        return adopteddate;
    }

    public void setAdopteddate(LocalDateTime adopteddate) {
        this.adopteddate = adopteddate;
    }

    public String getFatherphoto() {
        return fatherphoto;
    }

    public void setFatherphoto(String fatherphoto) {
        this.fatherphoto = fatherphoto;
    }

    public String getMotherphoto() {
        return motherphoto;
    }

    public void setMotherphoto(String motherphoto) {
        this.motherphoto = motherphoto;
    }

    public String getHeight() {
        return height;
    }

    public void setHeight(String height) {
        this.height = height;
    }

    public String getWeight() {
        return weight;
    }

    public void setWeight(String weight) {
        this.weight = weight;
    }

    public Orphanages getOrphanages2() {
        return orphanages2;
    }

    public void setOrphanages2(Orphanages orphanages2) {
        this.orphanages2 = orphanages2;
    }

    public List<Govtstaffsreport> getGovtstaffsreport1() {
        return govtstaffsreport1;
    }

    public void setGovtstaffsreport1(List<Govtstaffsreport> govtstaffsreport1) {
        this.govtstaffsreport1 = govtstaffsreport1;
    }

    public List<Postadoptioncheck> getPostadoptionchecks1() {
        return postadoptionchecks1;
    }

    public void setPostadoptionchecks1(List<Postadoptioncheck> postadoptionchecks1) {
        this.postadoptionchecks1 = postadoptionchecks1;
    }

    @ManyToOne
    @JoinColumn(name="orphanageid")
    private Orphanages orphanages2;

    @OneToMany(mappedBy = "childsdetails2")
    @JsonIgnore
    private List<Govtstaffsreport> govtstaffsreport1;

    @OneToMany(mappedBy = "childsdetails3")
    @JsonIgnore
    private List<Postadoptioncheck> postadoptionchecks1;
}
