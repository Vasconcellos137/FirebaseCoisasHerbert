addDoc -> inserir no BD 

await -> faz o mẽtodo assincrono (async) executar o addDoc antes d executar linha posterior

setDoc -> caso n exista referência, cria. Substitui tudo q já estava lá.
updateDoc -> Não substitui, cria um dado novo. 


# Arquitetura -> camadas

*Types (model) -> DTO*
- Mapeamento do q tem q enviar p BD
- Mapeia jason p mandar p BD e devolve depois

*Fluxo:*
user -> telas -> hooks -> service -> types(model)-DTO -> BD

