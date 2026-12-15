## Termosifone: entità
@s: Collega il termosifone a un'entità climate (valvola, termostato).
@m: Entità (climate
Collega il termosifone a un'entità «climate» di Home Assistant, per esempio la valvola termostatica (SONOFF o simili). In Live il termosifone si colora di caldo quando l'entità sta scaldando e sopra compare la temperatura attuale letta dall'entità.

«Sta scaldando» vale se l'entità dichiara l'azione «heating»; se non la dichiara, conta lo stato acceso/spento. Sotto il campo leggi cosa sta capendo l'app (per esempio «sta scaldando (heat, 21° → 22°)»).

## Caminetto e stufa: entità
@s: Fuoco acceso quando l'entità è accesa.
@m: Entità (acceso/spento)
Per caminetto, stufa e cucina a legna. Collega un'entità acceso/spento (un interruttore, un sensore binario…): in Live il fuoco si vede acceso quando l'entità è «on».

## Frigorifero: entità temperatura
@s: Mostra la temperatura del frigorifero sopra di lui.
@m: Entità (temperatura)
Collega il sensore di temperatura del frigorifero: in Live la temperatura compare sopra l'apparecchio, e diventa rossa se supera «Allarme sopra» (di partenza 8 °C).

## Allarme sopra
@s: Temperatura oltre la quale il frigorifero diventa rosso.
@m: Allarme sopra
Se la temperatura letta supera questo valore (di partenza 8 °C) il numero sopra il frigorifero diventa rosso.

## Elettrodomestico: entità
@s: Mostra se l'elettrodomestico è in funzione (stato o potenza).
@m: Entità (stato o potenza)
Per piano cottura a induzione, lavastoviglie, cappa, lavatrice e asciugatrice. Puoi collegare un interruttore/sensore di stato (acceso, in funzione…) oppure un sensore di potenza in W o kW: l'apparecchio risulta «in funzione» quando la potenza supera 5 W. Per l'induzione l'intensità della piastra segue la potenza. In 3D l'apparecchio cambia aspetto mentre lavora; sotto il campo leggi lo stato che l'app ha capito.

## Entità potenza (W)
@s: Sensore di potenza: mostra i watt sopra l'apparecchio.
@m: Entità potenza (W)
Collega un sensore di potenza (W o kW) per vedere sopra l'apparecchio i watt assorbiti, quando sono più di 5 W (da fermo non compare). Se non lo colleghi, i watt si leggono dall'entità principale quando questa è già in W o kW. Non serve per capire se è in funzione: per quello basta l'entità principale.

## PC e notebook: entità
@s: Acceso o spento in base a un'entità (per esempio il ping).
@m: Entità (es. ping)
Collega un'entità che dice se il computer è acceso: tipicamente un sensore «ping» (binary_sensor) o un interruttore. In Live il PC risulta acceso o spento di conseguenza. Se ha un sensore di potenza puoi aggiungere anche «Entità potenza».

## Prova (arredi)
@s: Simula lo stato acceso dell'arredo per vedere l'effetto.
@m: Prova (caldo|Prova (fuoco|Prova (mostra|Prova (in funzione|Prova (pc|Prova (notebook
Mostra l'arredo come se fosse acceso (caldo, fuoco, temperatura, in funzione) senza bisogno di un'entità. Resta salvata nella pianta finché non togli la spunta: ricordati di toglierla a fine prova.
