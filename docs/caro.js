// Each row gives the move, resulting board, SATB pitches in MIDI and onset in seconds.
const score = [
  {"move": "e4", "uci": "e2e4", "position": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR", "notes": [76, 67, 60, 45], "start": 0.07},
  {"move": "c6", "uci": "c7c6", "position": "rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR", "notes": [72, 64, 57, 41], "start": 1.2858},
  {"move": "d4", "uci": "d2d4", "position": "rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR", "notes": [74, 65, 60, 50], "start": 1.6489},
  {"move": "d5", "uci": "d7d5", "position": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR", "notes": [74, 64, 59, 43], "start": 2.4384},
  {"move": "e5", "uci": "e4e5", "position": "rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR", "notes": [76, 67, 59, 48], "start": 3.2279},
  {"move": "Bf5", "uci": "c8f5", "position": "rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR", "notes": [77, 69, 60, 50], "start": 4.4437},
  {"move": "Nf3", "uci": "g1f3", "position": "rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R", "notes": [77, 67, 59, 43], "start": 4.8068},
  {"move": "e6", "uci": "e7e6", "position": "rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R", "notes": [76, 67, 60, 48], "start": 5.5963},
  {"move": "Be2", "uci": "f1e2", "position": "rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/5N2/PPP1BPPP/RNBQK2R", "notes": [76, 67, 60, 45], "start": 6.3858},
  {"move": "c5", "uci": "c6c5", "position": "rn1qkbnr/pp3ppp/4p3/2ppPb2/3P4/5N2/PPP1BPPP/RNBQK2R", "notes": [72, 64, 57, 41], "start": 7.57},
  {"move": "O-O", "uci": "e1g1", "position": "rn1qkbnr/pp3ppp/4p3/2ppPb2/3P4/5N2/PPP1BPPP/RNBQ1RK1", "notes": [67, 65, 59, 43], "start": 8.7542},
  {"move": "Nc6", "uci": "b8c6", "position": "r2qkbnr/pp3ppp/2n1p3/2ppPb2/3P4/5N2/PPP1BPPP/RNBQ1RK1", "notes": [72, 64, 55, 48], "start": 9.5437}
];
const waveform = [27, 34, 29, 23, 19, 20, 15, 28, 31, 31, 32, 28, 22, 18, 33, 30, 23, 20, 24, 36, 29, 26, 20, 19, 16, 21, 32, 26, 32, 27, 22, 19, 30, 34, 28, 23, 19, 38, 32, 24, 21, 20, 19, 20, 33, 25, 22, 18, 18, 17, 24, 33, 25, 22, 19, 33, 28, 25, 19, 15, 12, 10, 8, 7, 7, 6, 6, 6, 4, 4, 4, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2];
