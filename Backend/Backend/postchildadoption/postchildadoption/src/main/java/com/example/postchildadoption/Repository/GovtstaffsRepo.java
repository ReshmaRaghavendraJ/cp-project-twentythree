package com.example.postchildadoption.Repository;

import com.example.postchildadoption.Entity.Govtstaffs;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface GovtstaffsRepo extends JpaRepository<Govtstaffs,Integer>
{
    Optional<Govtstaffs> findByEmailid(String emailid);
}
