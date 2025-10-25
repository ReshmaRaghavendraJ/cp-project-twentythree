package com.example.postchildadoption.Entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Govtstaffsreport
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer reportid;
    private String medicalissue;
    private String description;
    private String healthstatus;
    private String childcarestatus;
    private String emotionalstatus;
    private String physicalcondition;
    private String classname;
    private String schoolname;
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm",timezone = "Asia/Kolkata")
    private LocalDateTime lastvisitdate;
    private  String schoolperformance;
    private LocalDateTime reportcollecteddate;
    private String height;
    private String weight;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String latestpic;

    public Govtstaffsreport()
    {
    }

    public Govtstaffsreport(Integer reportid, String medicalissue, String description, String healthstatus, String childcarestatus, String emotionalstatus, String physicalcondition, String classname, String schoolname, LocalDateTime lastvisitdate, String schoolperformance, LocalDateTime reportcollecteddate, String height, String weight, String latestpic, Childsdetails childsdetails2, Govtstaffs govtstaffs1, Orphanages orphanages3) {
        this.reportid = reportid;
        this.medicalissue = medicalissue;
        this.description = description;
        this.healthstatus = healthstatus;
        this.childcarestatus = childcarestatus;
        this.emotionalstatus = emotionalstatus;
        this.physicalcondition = physicalcondition;
        this.classname = classname;
        this.schoolname = schoolname;
        this.lastvisitdate = lastvisitdate;
        this.schoolperformance = schoolperformance;
        this.reportcollecteddate = reportcollecteddate;
        this.height = height;
        this.weight = weight;
        this.latestpic = latestpic;
        this.childsdetails2 = childsdetails2;
        this.govtstaffs1 = govtstaffs1;
        this.orphanages3 = orphanages3;
    }

    public Integer getReportid() {
        return reportid;
    }

    public void setReportid(Integer reportid) {
        this.reportid = reportid;
    }

    public String getMedicalissue() {
        return medicalissue;
    }

    public void setMedicalissue(String medicalissue) {
        this.medicalissue = medicalissue;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getHealthstatus() {
        return healthstatus;
    }

    public void setHealthstatus(String healthstatus) {
        this.healthstatus = healthstatus;
    }

    public String getChildcarestatus() {
        return childcarestatus;
    }

    public void setChildcarestatus(String childcarestatus) {
        this.childcarestatus = childcarestatus;
    }

    public String getEmotionalstatus() {
        return emotionalstatus;
    }

    public void setEmotionalstatus(String emotionalstatus) {
        this.emotionalstatus = emotionalstatus;
    }

    public String getPhysicalcondition() {
        return physicalcondition;
    }

    public void setPhysicalcondition(String physicalcondition) {
        this.physicalcondition = physicalcondition;
    }

    public String getClassname() {
        return classname;
    }

    public void setClassname(String classname) {
        this.classname = classname;
    }

    public String getSchoolname() {
        return schoolname;
    }

    public void setSchoolname(String schoolname) {
        this.schoolname = schoolname;
    }

    public LocalDateTime getLastvisitdate() {
        return lastvisitdate;
    }

    public void setLastvisitdate(LocalDateTime lastvisitdate) {
        this.lastvisitdate = lastvisitdate;
    }

    public String getSchoolperformance() {
        return schoolperformance;
    }

    public void setSchoolperformance(String schoolperformance) {
        this.schoolperformance = schoolperformance;
    }

    public LocalDateTime getReportcollecteddate() {
        return reportcollecteddate;
    }

    public void setReportcollecteddate(LocalDateTime reportcollecteddate) {
        this.reportcollecteddate = reportcollecteddate;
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

    public String getLatestpic() {
        return latestpic;
    }

    public void setLatestpic(String latestpic) {
        this.latestpic = latestpic;
    }

    public Childsdetails getChildsdetails2() {
        return childsdetails2;
    }

    public void setChildsdetails2(Childsdetails childsdetails2) {
        this.childsdetails2 = childsdetails2;
    }

    public Govtstaffs getGovtstaffs1() {
        return govtstaffs1;
    }

    public void setGovtstaffs1(Govtstaffs govtstaffs1) {
        this.govtstaffs1 = govtstaffs1;
    }

    public Orphanages getOrphanages3() {
        return orphanages3;
    }

    public void setOrphanages3(Orphanages orphanages3) {
        this.orphanages3 = orphanages3;
    }

    @ManyToOne
    @JoinColumn(name="childid")
    private Childsdetails childsdetails2;

    @ManyToOne
    @JoinColumn(name="govtstaffid")
    private Govtstaffs govtstaffs1;

    @ManyToOne
    @JoinColumn(name="orphanageid")
    private Orphanages orphanages3;
}
