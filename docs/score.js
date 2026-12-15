// Each row gives the move, resulting board, SATB pitches in MIDI and onset in seconds.
const score = [
  {"move": "d4", "uci": "d2d4", "position": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR", "notes": [74, 67, 59, 43], "start": 0.07},
  {"move": "d5", "uci": "d7d5", "position": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR", "notes": [74, 65, 57, 50], "start": 0.7518},
  {"move": "c4", "uci": "c2c4", "position": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR", "notes": [72, 67, 60, 52], "start": 1.4336},
  {"move": "e6", "uci": "e7e6", "position": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR", "notes": [76, 69, 60, 45], "start": 2.1155},
  {"move": "Nc3", "uci": "b1c3", "position": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR", "notes": [72, 69, 60, 53], "start": 2.8314},
  {"move": "Nf6", "uci": "g8f6", "position": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR", "notes": [77, 69, 62, 50], "start": 3.5132},
  {"move": "Bg5", "uci": "c1g5", "position": "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR", "notes": [79, 71, 62, 43], "start": 4.195},
  {"move": "Be7", "uci": "f8e7", "position": "rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR", "notes": [76, 67, 60, 48], "start": 4.8768},
  {"move": "e3", "uci": "e2e3", "position": "rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR", "notes": [76, 69, 60, 45], "start": 5.6405},
  {"move": "O-O", "uci": "e8g8", "position": "rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR", "notes": [79, 67, 60, 52], "start": 6.3223},
  {"move": "Nf3", "uci": "g1f3", "position": "rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R", "notes": [77, 69, 57, 50], "start": 7.0041},
  {"move": "Nbd7", "uci": "b8d7", "position": "r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R", "notes": [74, 65, 59, 43], "start": 7.7268},
  {"move": "Rc1", "uci": "a1c1", "position": "r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/2RQKB1R", "notes": [72, 64, 60, 45], "start": 8.5109},
  {"move": "c6", "uci": "c7c6", "position": "r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2N1PN2/PP3PPP/2RQKB1R", "notes": [72, 64, 55, 48], "start": 9.9427}
];
