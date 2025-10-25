package com.example.postchildadoption.Repository;

import com.example.postchildadoption.Entity.Childsdetails;
import com.example.postchildadoption.Entity.Orphanages;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChildsdetailsRepo extends JpaRepository<Childsdetails,Integer>
{
    List<Childsdetails> findByOrphanages2(Orphanages orphanageinfo);
}
