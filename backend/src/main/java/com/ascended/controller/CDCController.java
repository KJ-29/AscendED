package com.ascended.controller;


import com.ascended.entity.CDC;
import com.ascended.service.CDCService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/cdc")
@CrossOrigin(origins="*")
public class CDCController {



    @Autowired
    private CDCService cdcService;




    @PostMapping("/login")
    public CDC login(
            @RequestBody CDC cdc){



        return cdcService.login(
                cdc.getCdcId(),
                cdc.getPassword()
        );


    }





    @PostMapping("/create")
    public CDC createCDC(
            @RequestBody CDC cdc){


        return cdcService.createCDC(cdc);


    }



}