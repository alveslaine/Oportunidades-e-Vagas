package com.oportunidades.oportunidades.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.oportunidades.oportunidades.model.Vaga;
import com.oportunidades.oportunidades.repository.VagaRepository;

@Service
public class VagaService {

    private final VagaRepository vagaRepository;

    public VagaService(VagaRepository vagaRepository) {
        this.vagaRepository = vagaRepository;
    }

    public List<Vaga> listarTodas() {
        return vagaRepository.findAll();
    }

    public Optional<Vaga> buscarPorId(Long id) {
        return vagaRepository.findById(id);
    }

    public Vaga cadastrar(Vaga vaga) {
        vaga.setId(null);
        return vagaRepository.save(vaga);
    }

    public Optional<Vaga> atualizar(Long id, Vaga vaga) {
        return vagaRepository.findById(id)
                .map(resposta -> {
                    vaga.setId(id);
                    return vagaRepository.save(vaga);
                });
    }

    public boolean excluir(Long id) {
        if (!vagaRepository.existsById(id)) {
            return false;
        }

        vagaRepository.deleteById(id);
        return true;
    }
}
