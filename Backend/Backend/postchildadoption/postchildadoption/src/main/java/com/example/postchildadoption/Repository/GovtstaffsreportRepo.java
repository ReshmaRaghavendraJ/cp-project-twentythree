package com.example.postchildadoption.Repository;

import com.example.postchildadoption.Entity.Govtstaffsreport;
import com.example.postchildadoption.Entity.Orphanages;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GovtstaffsreportRepo extends JpaRepository<Govtstaffsreport,Integer>
{
    List<Govtstaffsreport> findByOrphanages3(Orphanages orphanageinfo);
}
