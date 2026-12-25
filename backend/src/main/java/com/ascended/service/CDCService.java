package com.ascended.service;


import com.ascended.entity.CDC;
import com.ascended.repository.CDCRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;



@Service
public class CDCService {


    @Autowired
    private CDCRepository cdcRepository;



    public CDC login(String cdcId,String password){


        CDC cdc =
        cdcRepository.findByCdcId(cdcId);



        if(cdc!=null &&
           cdc.getPassword().equals(password)){


            return cdc;

        }


        return null;

    }



    public CDC createCDC(CDC cdc){


        return cdcRepository.save(cdc);

    }


}