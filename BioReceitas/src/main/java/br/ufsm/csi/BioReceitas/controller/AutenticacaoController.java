package br.ufsm.csi.BioReceitas.controller;

import br.ufsm.csi.BioReceitas.dto.LoginRequestDTO;
import br.ufsm.csi.BioReceitas.dto.UsuarioResponseDTO;
import br.ufsm.csi.BioReceitas.service.UsuarioService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AutenticacaoController {

    private final UsuarioService usuarioService;

    public AutenticacaoController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @PostMapping("/login")
    public ResponseEntity<UsuarioResponseDTO> login(@RequestBody LoginRequestDTO dto) {
        UsuarioResponseDTO response = usuarioService.realizarLogin(dto);

        return ResponseEntity.ok(response);
    }
}