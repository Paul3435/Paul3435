// Deep Blue–Kasparov, New York 1997. The melody follows the destination files.
const initial = {"label": "7... h6", "uci": "h7h6", "position": "r1bqkb1r/pp1n1pp1/2p1pn1p/6N1/3P4/3B1N2/PPP2PPP/R1BQK2R"};
const score = [
  {"label": "8. Nxe6", "uci": "g5e6", "position": "r1bqkb1r/pp1n1pp1/2p1Nn1p/8/3P4/3B1N2/PPP2PPP/R1BQK2R", "note": "E4", "start": 0.093},
  {"label": "8... Qe7", "uci": "d8e7", "position": "r1b1kb1r/pp1nqpp1/2p1Nn1p/8/3P4/3B1N2/PPP2PPP/R1BQK2R", "note": "E5", "start": 1.1566},
  {"label": "9. O-O", "uci": "e1g1", "position": "r1b1kb1r/pp1nqpp1/2p1Nn1p/8/3P4/3B1N2/PPP2PPP/R1BQ1RK1", "note": "G5", "start": 1.4566},
  {"label": "9... fxe6", "uci": "f7e6", "position": "r1b1kb1r/pp1nq1p1/2p1pn1p/8/3P4/3B1N2/PPP2PPP/R1BQ1RK1", "note": "E5", "start": 2.5203},
  {"label": "10. Bg6+", "uci": "d3g6", "position": "r1b1kb1r/pp1nq1p1/2p1pnBp/8/3P4/5N2/PPP2PPP/R1BQ1RK1", "note": "G5", "start": 2.8203},
  {"label": "10... Kd8", "uci": "e8d8", "position": "r1bk1b1r/pp1nq1p1/2p1pnBp/8/3P4/5N2/PPP2PPP/R1BQ1RK1", "note": "D5", "start": 4.1975},
  {"label": "11. Bf4", "uci": "c1f4", "position": "r1bk1b1r/pp1nq1p1/2p1pnBp/8/3P1B2/5N2/PPP2PPP/R2Q1RK1", "note": "F5", "start": 5.2407},
  {"label": "11... b5", "uci": "b7b5", "position": "r1bk1b1r/p2nq1p1/2p1pnBp/1p6/3P1B2/5N2/PPP2PPP/R2Q1RK1", "note": "B4", "start": 5.5475},
  {"label": "12. a4", "uci": "a2a4", "position": "r1bk1b1r/p2nq1p1/2p1pnBp/1p6/P2P1B2/5N2/1PP2PPP/R2Q1RK1", "note": "A4", "start": 6.6112},
  {"label": "12... Bb7", "uci": "c8b7", "position": "r2k1b1r/pb1nq1p1/2p1pnBp/1p6/P2P1B2/5N2/1PP2PPP/R2Q1RK1", "note": "B4", "start": 6.9112},
  {"label": "13. Re1", "uci": "f1e1", "position": "r2k1b1r/pb1nq1p1/2p1pnBp/1p6/P2P1B2/5N2/1PP2PPP/R2QR1K1", "note": "E5", "start": 7.968},
  {"label": "13... Nd5", "uci": "f6d5", "position": "r2k1b1r/pb1nq1p1/2p1p1Bp/1p1n4/P2P1B2/5N2/1PP2PPP/R2QR1K1", "note": "D5", "start": 8.2748},
  {"label": "14. Bg3", "uci": "f4g3", "position": "r2k1b1r/pb1nq1p1/2p1p1Bp/1p1n4/P2P4/5NB1/1PP2PPP/R2QR1K1", "note": "G4", "start": 10.0066},
  {"label": "14... Kc8", "uci": "d8c8", "position": "r1k2b1r/pb1nq1p1/2p1p1Bp/1p1n4/P2P4/5NB1/1PP2PPP/R2QR1K1", "note": "C5", "start": 11.0021},
  {"label": "15. axb5", "uci": "a4b5", "position": "r1k2b1r/pb1nq1p1/2p1p1Bp/1P1n4/3P4/5NB1/1PP2PPP/R2QR1K1", "note": "B4", "start": 12.0657},
  {"label": "15... cxb5", "uci": "c6b5", "position": "r1k2b1r/pb1nq1p1/4p1Bp/1p1n4/3P4/5NB1/1PP2PPP/R2QR1K1", "note": "B5", "start": 12.3657},
  {"label": "16. Qd3", "uci": "d1d3", "position": "r1k2b1r/pb1nq1p1/4p1Bp/1p1n4/3P4/3Q1NB1/1PP2PPP/R3R1K1", "note": "D5", "start": 13.4225},
  {"label": "16... Bc6", "uci": "b7c6", "position": "r1k2b1r/p2nq1p1/2b1p1Bp/1p1n4/3P4/3Q1NB1/1PP2PPP/R3R1K1", "note": "C5", "start": 13.7294},
  {"label": "17. Bf5", "uci": "g6f5", "position": "r1k2b1r/p2nq1p1/2b1p2p/1p1n1B2/3P4/3Q1NB1/1PP2PPP/R3R1K1", "note": "F5", "start": 15.093},
  {"label": "17... exf5", "uci": "e6f5", "position": "r1k2b1r/p2nq1p1/2b4p/1p1n1p2/3P4/3Q1NB1/1PP2PPP/R3R1K1", "note": "F4", "start": 16.1498},
  {"label": "18. Rxe7", "uci": "e1e7", "position": "r1k2b1r/p2nR1p1/2b4p/1p1n1p2/3P4/3Q1NB1/1PP2PPP/R5K1", "note": "E4", "start": 16.4566},
  {"label": "18... Bxe7", "uci": "f8e7", "position": "r1k4r/p2nb1p1/2b4p/1p1n1p2/3P4/3Q1NB1/1PP2PPP/R5K1", "note": "E5", "start": 17.8203},
  {"label": "19. c4", "uci": "c2c4", "position": "r1k4r/p2nb1p1/2b4p/1p1n1p2/2PP4/3Q1NB1/1P3PPP/R5K1", "note": "C5", "start": 19.3106}
];
const waveform = [33, 31, 25, 22, 29, 30, 23, 25, 13, 27, 36, 29, 27, 24, 21, 27, 23, 22, 13, 27, 36, 28, 24, 22, 29, 34, 22, 21, 14, 29, 35, 28, 26, 22, 19, 18, 30, 24, 12, 16, 38, 27, 25, 26, 28, 26, 26, 21, 20, 25, 36, 27, 25, 23, 25, 30, 27, 23, 23, 30, 35, 29, 24, 18, 24, 34, 28, 26, 22, 11, 35, 28, 24, 23, 20, 17, 16, 13, 11, 10, 8, 5, 2, 2];
