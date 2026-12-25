package com.ascended.repository;


import com.ascended.entity.CDC;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface CDCRepository 
extends JpaRepository<CDC,String>{


    CDC findByCdcId(String cdcId);


}