package com.example.postchildadoption.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.security.SecureRandom;
import java.util.Optional;

@Entity
@Getter
@Setter

public class Orphanagestaffs
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer orphanstaffid;
    private String staffname;
    private String qualification;
    private String age;
    private String gender;
    private String emailid;
    private String password;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String pic;

    public Orphanagestaffs()
    {
    }

    public  void generatepaswd()
    {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        SecureRandom random = new SecureRandom();
        StringBuilder passwordBuilder = new StringBuilder(8);

        for (int i = 0; i < 8; i++) { // Generate an 8-character password
            int index = random.nextInt(chars.length());
            passwordBuilder.append(chars.charAt(index));
        }
        this.password = passwordBuilder.toString();
    }

    public Orphanagestaffs(Integer orphanstaffid, String staffname, String qualification, String age, String gender, String emailid, String password, String pic, Orphanages orphanages1) {
        this.orphanstaffid = orphanstaffid;
        this.staffname = staffname;
        this.qualification = qualification;
        this.age = age;
        this.gender = gender;
        this.emailid = emailid;
        this.password = password;
        this.pic = pic;
        this.orphanages1 = orphanages1;
    }

    public Integer getOrphanstaffid() {
        return orphanstaffid;
    }

    public void setOrphanstaffid(Integer orphanstaffid) {
        this.orphanstaffid = orphanstaffid;
    }

    public String getStaffname() {
        return staffname;
    }

    public void setStaffname(String staffname) {
        this.staffname = staffname;
    }

    public String getQualification() {
        return qualification;
    }

    public void setQualification(String qualification) {
        this.qualification = qualification;
    }

    public String getAge() {
        return age;
    }

    public void setAge(String age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPic() {
        return pic;
    }

    public void setPic(String pic) {
        this.pic = pic;
    }

    public Orphanages getOrphanages1() {
        return orphanages1;
    }

    public void setOrphanages1(Orphanages orphanages1) {
        this.orphanages1 = orphanages1;
    }

    @ManyToOne
    @JoinColumn(name="orphanageid")
    private Orphanages orphanages1;

}
