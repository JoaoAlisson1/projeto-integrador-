package br.ufsm.csi.BioReceitas.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ReceitaBioinsumoResponseDTO {

    private Double quantidade;
    private String unidade;
    private UUID idBioinsumo;
    private String nomeBioinsumo;
    private String tipoBioinsumo;
}
