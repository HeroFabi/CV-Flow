# Instrukcja konfiguracji Supabase

Abyśmy mogli wdrożyć system logowania i zapisu CV w chmurze, potrzebuję, abyś wykonał kilka kroków na stronie Supabase.

1.  **Zarejestruj się / Zaloguj się**:
    *   Wejdź na [supabase.com](https://supabase.com).
    *   Stwórz darmowe konto (możesz użyć GitHub).

2.  **Stwórz nowy projekt**:
    *   Kliknij "New Project".
    *   Wybierz organizację (Twoje konto).
    *   **Name**: `cv-flow` (lub inna nazwa).
    *   **Database Password**: Ważne! Wygeneruj silne hasło i zapisz je gdzieś (choć nie będzie nam potrzebne do łączenia z frontendu, warto je mieć).
    *   **Region**: Wybierz `Central Europe (Frankfurt)` dla najlepszej wydajności w Polsce.
    *   Kliknij "Create new project".

3.  **Pobierz Klucze API**:
    *   Poczekaj chwilę, aż projekt się utworzy (może to potrwać minutę).
    *   W menu po lewej stronie wybierz ikone zębatki (**Project Settings**).
    *   Kliknij sekcję **API**.
    *   Znajdź sekcję **Project URL** i skopiuj URL.
    *   Znajdź sekcję **Project API keys** i skopiuj klucz `anon` `public`.

4.  **Podaj dane**:
    *   Wróć do czatu i wklej te dwie wartości.
    *   LUB stwórz plik `.env.local` w folderze projektu i wklej je w formacie:
        ```bash
        NEXT_PUBLIC_SUPABASE_URL=twoj_url
        NEXT_PUBLIC_SUPABASE_ANON_KEY=twoj_klucz_anon
        ```

Po wykonaniu tych kroków będę mógł zaimplementować logowanie!
