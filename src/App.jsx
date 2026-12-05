import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000/api/v1/services/";

function App() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error("Не удалось получить данные");
        return response.json();
      })
      .then((data) => setServices(data.results || []))
      .catch(() => setError("Не удалось подключиться к Django. Проверьте, запущен ли сервер."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="page">
      <header>
        <div>
          <span className="eyebrow">КОМПАНИЯ</span>
          <h1>Наши услуги</h1>
          <p>Информация загружается с Django-сервера.</p>
        </div>
      </header>
      {loading && <p className="message">Загрузка...</p>}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && services.length === 0 && (
        <p className="message">Пока услуг нет. Добавьте их через админ-панель Django.</p>
      )}
      <section className="services">
        {services.map((service) => (
          <article className="service" key={service.id}>
            <h2>{service.name}</h2>
            <p>{service.description}</p>
            <div className="details">
              <strong>{service.price} грн</strong>
              <span>{service.duration}</span>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
