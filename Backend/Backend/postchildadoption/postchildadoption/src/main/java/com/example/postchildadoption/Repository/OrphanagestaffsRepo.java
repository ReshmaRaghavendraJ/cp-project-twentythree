package com.example.postchildadoption.Repository;

import com.example.postchildadoption.Entity.Orphanages;
import com.example.postchildadoption.Entity.Orphanagestaffs;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrphanagestaffsRepo extends JpaRepository<Orphanagestaffs,Integer>
{
    Optional<Orphanagestaffs> findByEmailid(String emailid);

    List<Orphanagestaffs> findByOrphanages1(Orphanages orphanageinfo);
}
