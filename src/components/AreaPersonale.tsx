// File: components/AreaPersonale.jsx
// Sezione da inserire nel sito revolutiongymbacoli.it
// Collega il sito all'area personale: prenotazione corsi, rinnovo, iscrizione.

const AREA = 'https://revolution-desk.vercel.app/area.html';

export default function AreaPersonale() {
  return (
    <section id="area-personale" className="rg-area">
      <div className="rg-wrap">

        <div className="rg-eyebrow">Area riservata</div>
        <h2 className="rg-titolo">FAI TUTTO DA SOLO, QUANDO VUOI</h2>
        <p className="rg-lead">
          Prenota i corsi, rinnova l&apos;abbonamento o iscriviti online.
          Senza telefonate, senza aspettare la segreteria.
        </p>

        <div className="rg-griglia">

          <a className="rg-card rg-oro" href={AREA}>
            <span className="rg-ic">📅</span>
            <span className="rg-nm">Prenota un corso</span>
            <span className="rg-ds">
              Hyrox Training, Pilates, Riequilibrio Posturale, Mobility &amp; Postura.
              Vedi i posti liberi e prenoti in un tocco.
            </span>
            <span className="rg-go">Prenota →</span>
          </a>

          <a className="rg-card" href={AREA}>
            <span className="rg-ic">🔄</span>
            <span className="rg-nm">Rinnova l&apos;abbonamento</span>
            <span className="rg-ds">
              Il nuovo periodo parte dalla scadenza di quello in corso:
              non perdi nemmeno un giorno.
            </span>
            <span className="rg-go">Rinnova →</span>
          </a>

          <a className="rg-card" href={AREA}>
            <span className="rg-ic">✨</span>
            <span className="rg-nm">Iscriviti online</span>
            <span className="rg-ds">
              Prima volta da noi? Scegli l&apos;abbonamento, paga in sicurezza
              e vieni ad allenarti.
            </span>
            <span className="rg-go">Inizia →</span>
          </a>

        </div>

        <p className="rg-nota">
          Per entrare basta la tua email: ti mandiamo un codice, niente password da ricordare.
        </p>

      </div>

      <style jsx>{`
        .rg-area {
          background: #141414;
          padding: 90px 0;
          border-top: 1px solid #2a2a2a;
        }
        .rg-wrap {
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .rg-eyebrow {
          font-size: 12px;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #e0b93c;
          font-weight: 700;
          margin-bottom: 14px;
        }
        .rg-titolo {
          font-size: clamp(28px, 4.5vw, 46px);
          font-weight: 800;
          color: #fff;
          line-height: 1.12;
          margin: 0 0 16px;
          letter-spacing: -0.5px;
        }
        .rg-lead {
          font-size: 17px;
          color: #c2c2c2;
          line-height: 1.65;
          max-width: 620px;
          margin: 0 0 46px;
        }
        .rg-griglia {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
          gap: 18px;
        }
        .rg-card {
          display: flex;
          flex-direction: column;
          background: #1e1e1e;
          border: 1px solid #3a3a3a;
          border-radius: 18px;
          padding: 30px 26px;
          text-decoration: none;
          transition: transform .18s ease, border-color .18s ease;
        }
        .rg-card:hover {
          transform: translateY(-4px);
          border-color: #e0b93c;
        }
        .rg-oro {
          background: linear-gradient(150deg, #e0b93c, #c9a227);
          border-color: #e0b93c;
        }
        .rg-ic { font-size: 32px; margin-bottom: 18px; }
        .rg-nm {
          font-size: 21px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 10px;
        }
        .rg-oro .rg-nm { color: #141414; }
        .rg-ds {
          font-size: 15px;
          color: #b8b8b8;
          line-height: 1.6;
          flex: 1;
          margin-bottom: 22px;
        }
        .rg-oro .rg-ds { color: rgba(20,20,20,.78); }
        .rg-go {
          font-size: 15px;
          font-weight: 700;
          color: #e0b93c;
        }
        .rg-oro .rg-go { color: #141414; }
        .rg-nota {
          font-size: 14.5px;
          color: #8f8f8f;
          margin: 30px 0 0;
          text-align: center;
        }
        @media (max-width: 640px) {
          .rg-area { padding: 60px 0; }
          .rg-card { padding: 26px 22px; }
        }
      `}</style>
    </section>
  );
}
