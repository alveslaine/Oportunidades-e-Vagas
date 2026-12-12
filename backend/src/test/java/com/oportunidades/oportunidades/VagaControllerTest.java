package com.oportunidades.oportunidades;

import static org.hamcrest.Matchers.hasSize;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import com.oportunidades.oportunidades.controller.VagaController;
import com.oportunidades.oportunidades.model.Vaga;
import com.oportunidades.oportunidades.repository.VagaRepository;

	@WebMvcTest(VagaController.class)
	class VagaControllerTest {

	    @Autowired
	    private MockMvc mockMvc;

	    @MockitoBean
	    private VagaRepository vagaRepository;

	    @Test
	    void deveListarTodasAsVagas() throws Exception {

	        Vaga vaga = new Vaga();
	        vaga.setId(1L);
	        vaga.setNome("Desenvolvedora Java");

	        when(vagaRepository.findAll()).thenReturn(List.of(vaga));

	        mockMvc.perform(get("/vagas"))
	                .andExpect(status().isOk())
	                .andExpect(jsonPath("$", hasSize(1)))
	                .andExpect(jsonPath("$[0].nome").value("Desenvolvedora Java"));
	    }
	}



