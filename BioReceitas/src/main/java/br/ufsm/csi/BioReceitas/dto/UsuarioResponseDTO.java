package br.ufsm.csi.BioReceitas.dto;

import br.ufsm.csi.BioReceitas.model.enums.TipoUsuario;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class UsuarioResponseDTO {

    private UUID id;
    private String nome;
    private String email;
    private TipoUsuario tipoUsuario;
    private LocalDateTime dataCadastro;
}
