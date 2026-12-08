import { useEffect, useState, type FormEvent } from "react";

import {
  ANNOUNCEMENT_LIMITS,
  WEEKDAYS,
  requestAnnouncements,
  type AnnouncementSnapshot,
  type GroupMeeting,
  type UpcomingEvent,
} from "@entities/announcement";

import "./EventsAdminPage.css";

type Row<T> = T & { id: string };

const withId = <T,>(row: T): Row<T> => ({ ...row, id: crypto.randomUUID() });

const withoutId = <T,>({ id, ...row }: Row<T>) => row;

const updateRow = <T,>(rows: Row<T>[], id: string, changes: Partial<T>) =>
  rows.map((row) => (row.id === id ? { ...row, ...changes } : row));

const errorMessage = (error: unknown) => {
  if (error instanceof Error) {
    switch (error.message) {
      case "401":
        return "Ключ доступа не подошёл. Введите действующий ключ.";
      case "409":
        return "Объявления изменились на сервере. Скопируйте свои правки и войдите снова, чтобы открыть актуальную версию.";
      case "400":
        return "Проверьте даты и заполнение полей.";
      case "503":
        return "Редактирование пока недоступно на этом стенде.";
      default:
        break;
    }
  }
  return "Не удалось связаться с сервером. Попробуйте ещё раз.";
};

export const EventsAdminPage = (): JSX.Element => {
  const [key, setKey] = useState("");
  const [snapshot, setSnapshot] = useState<AnnouncementSnapshot>();
  const [events, setEvents] = useState<Row<UpcomingEvent>[]>([]);
  const [groups, setGroups] = useState<Row<GroupMeeting>[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const previous = document.title;
    document.title = "Редактор объявлений · Церковь ЕХБ Архангельска";
    return () => {
      document.title = previous;
    };
  }, []);

  const load = (value: AnnouncementSnapshot) => {
    setSnapshot(value);
    setEvents(value.content.events.map(withId));
    setGroups(value.content.groups.map(withId));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setSaved(false);
    setMessage("");
    try {
      const accessKey = key.trim();
      if (!/^[!-~]{24,}$/.test(accessKey)) throw new Error("401");
      const result = await requestAnnouncements({
        method: snapshot ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${accessKey}`,
          "Content-Type": "application/json",
        },
        body: snapshot
          ? JSON.stringify({
              revision: snapshot.revision,
              content: {
                events: events.map(withoutId),
                groups: groups.map(withoutId),
              },
            })
          : undefined,
      });
      load(result);
      setSaved(Boolean(snapshot));
    } catch (error) {
      setMessage(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const exit = () => {
    setKey("");
    setSnapshot(undefined);
    setGroups([]);
    setEvents([]);
    setMessage("");
    setSaved(false);
  };

  const edit = () => {
    setMessage("");
    setSaved(false);
  };

  return (
    <main className="events-admin">
      <header className="events-admin__header">
        <a href="/events/">← К слайдам</a>
        {snapshot && (
          <button type="button" onClick={exit} disabled={busy}>
            Выйти
          </button>
        )}
      </header>
      <h1>Редактор объявлений</h1>

      <form onSubmit={submit} onChange={edit}>
        {snapshot ? (
          <>
            <fieldset disabled={busy}>
              <legend>Ближайшие события</legend>
              {events.map(({ id, date, title }, index) => (
                <div className="events-admin__row" key={id}>
                  <label htmlFor={`date-${id}`}>
                    <span>Дата</span>
                    <input
                      id={`date-${id}`}
                      type="date"
                      value={date}
                      required
                      onChange={(event) => {
                        setEvents(
                          updateRow(events, id, { date: event.target.value })
                        );
                      }}
                    />
                  </label>
                  <label htmlFor={`title-${id}`}>
                    <span>Событие</span>
                    <input
                      id={`title-${id}`}
                      value={title}
                      required
                      maxLength={ANNOUNCEMENT_LIMITS.title}
                      onChange={(event) => {
                        setEvents(
                          updateRow(events, id, { title: event.target.value })
                        );
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    aria-label={`Удалить событие ${index + 1}`}
                    onClick={() => {
                      edit();
                      setEvents(events.filter((row) => row.id !== id));
                    }}
                  >
                    Удалить
                  </button>
                </div>
              ))}
              <button
                type="button"
                disabled={events.length >= ANNOUNCEMENT_LIMITS.events}
                onClick={() => {
                  edit();
                  setEvents([...events, withId({ date: "", title: "" })]);
                }}
              >
                Добавить событие
              </button>
            </fieldset>

            <fieldset disabled={busy}>
              <legend>Малые группы</legend>
              {groups.map(({ id, place, weekday, time }, index) => (
                <div
                  className="events-admin__row events-admin__row--group"
                  key={id}
                >
                  <label htmlFor={`place-${id}`}>
                    <span>Место</span>
                    <input
                      id={`place-${id}`}
                      value={place}
                      required
                      maxLength={ANNOUNCEMENT_LIMITS.place}
                      onChange={(event) => {
                        setGroups(
                          updateRow(groups, id, { place: event.target.value })
                        );
                      }}
                    />
                  </label>
                  <label htmlFor={`weekday-${id}`}>
                    <span>День</span>
                    <select
                      id={`weekday-${id}`}
                      value={weekday}
                      onChange={(event) => {
                        setGroups(
                          updateRow(groups, id, { weekday: event.target.value })
                        );
                      }}
                    >
                      {WEEKDAYS.map((day) => (
                        <option key={day}>{day}</option>
                      ))}
                    </select>
                  </label>
                  <label htmlFor={`time-${id}`}>
                    <span>Время</span>
                    <input
                      id={`time-${id}`}
                      value={time}
                      required
                      maxLength={ANNOUNCEMENT_LIMITS.time}
                      onChange={(event) => {
                        setGroups(
                          updateRow(groups, id, { time: event.target.value })
                        );
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    aria-label={`Удалить группу ${index + 1}`}
                    onClick={() => {
                      edit();
                      setGroups(groups.filter((row) => row.id !== id));
                    }}
                  >
                    Удалить
                  </button>
                </div>
              ))}
              <button
                type="button"
                disabled={groups.length >= ANNOUNCEMENT_LIMITS.groups}
                onClick={() => {
                  edit();
                  setGroups([
                    ...groups,
                    withId({ place: "", weekday: WEEKDAYS[0], time: "" }),
                  ]);
                }}
              >
                Добавить группу
              </button>
            </fieldset>
          </>
        ) : (
          <label className="events-admin__key" htmlFor="announcements-key">
            <span>Ключ доступа</span>
            <input
              id="announcements-key"
              type="password"
              autoComplete="current-password"
              value={key}
              disabled={busy}
              onChange={(event) => setKey(event.target.value)}
              required
            />
          </label>
        )}
        <div className="events-admin__actions">
          <button
            className="events-admin__primary"
            type="submit"
            disabled={busy}
          >
            {snapshot ? "Опубликовать" : "Войти"}
          </button>
          {busy && <p role="status">Подождите…</p>}
          {saved && <p role="status">Объявления обновлены.</p>}
          {message && <p role="alert">{message}</p>}
        </div>
      </form>
    </main>
  );
};
