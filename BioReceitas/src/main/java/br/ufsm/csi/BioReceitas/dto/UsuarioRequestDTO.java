package br.ufsm.csi.BioReceitas.dto;

import br.ufsm.csi.BioReceitas.model.enums.TipoUsuario;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;


import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class UsuarioRequestDTO {
    @NotBlank
    private String nome;

    @Email
    @NotBlank
    private String email;
    @NotBlank
    private String senha;

    private TipoUsuario tipoUsuario;


}
