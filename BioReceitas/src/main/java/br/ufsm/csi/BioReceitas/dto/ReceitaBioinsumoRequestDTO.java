package br.ufsm.csi.BioReceitas.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ReceitaBioinsumoRequestDTO {

    private UUID idBioinsumo;
    //private String nomeBioinsumo;
    private Double quantidade;
    private String unidade;
}
