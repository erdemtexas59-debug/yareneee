from flask import Flask, render_template, request, jsonify
from pathlib import Path
import json
from datetime import datetime, timezone

app = Flask(__name__)

DEFAULT_USERS = {
    "erdem": {
        "pass": "2000",
        "title": "Erdem'in Macera İstasyonu",
        "msg": "Selam Erdem! Senin sarsılmaz güvenin ve desteğin bu dostluğun temel taşı. Gece veya gündüz, her zaman buradayız.",
        "color": "linear-gradient(135deg, #1e40af, #3b82f6)",
        "icon": "shield",
    },
    "yaren": {
        "pass": "2003",
        "title": "Yaren'in İlham Bahçesi",
        "msg": "Hoş geldin Yaren! Enerjin ve neşenle bu dostluğu her gün yeniden parlatıyorsun. Seninle her an bir macera.",
        "color": "linear-gradient(135deg, #be185d, #f43f5e)",
        "icon": "sparkles",
    },
}

DATA_DIR = Path(__file__).parent / "data"
USERS_PATH = DATA_DIR / "users.json"


def load_users() -> dict:
    if USERS_PATH.exists():
        try:
            return json.loads(USERS_PATH.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            return DEFAULT_USERS.copy()
    return DEFAULT_USERS.copy()


def save_users(data: dict) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    USERS_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


USERS = load_users()

ALLOWED_IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
MESSAGES_PATH = DATA_DIR / "messages.json"
TODOS_PATH = DATA_DIR / "todos.json"
CONFESSION_YAREN_PATH = DATA_DIR / "confession_yaren.json"
CONFESSION_ERDEM_PATH = DATA_DIR / "confession_erdem.json"
CAPTIONS_EDIT_PATH = DATA_DIR / "captions_edit.json"
THOUGHTS_PATH = DATA_DIR / "thoughts.json"
PETS_PATH = DATA_DIR / "pets.json"
PLANT_PATH = DATA_DIR / "plant.json"
MOODS_PATH = DATA_DIR / "moods.json"
WISHLIST_PATH = DATA_DIR / "wishlist.json"
PLANS_PATH = DATA_DIR / "plans.json"
BUCKETLIST_PATH = DATA_DIR / "bucketlist.json"


@app.get("/")
def index():
    return render_template("index.html")


def load_captions(img_dir: Path) -> dict:
    captions_path = img_dir / "captions.json"
    if not captions_path.exists():
        return {}
    try:
        return json.loads(captions_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}


def save_captions(img_dir: Path, data: dict) -> None:
    captions_path = img_dir / "captions.json"
    captions_path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def load_captions_edit() -> dict:
    if not CAPTIONS_EDIT_PATH.exists():
        return {}
    try:
        return json.loads(CAPTIONS_EDIT_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}


def save_captions_edit(data: dict) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    CAPTIONS_EDIT_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


@app.get("/memories")
def memories():
    img_dir = Path(app.static_folder) / "img"
    if not img_dir.exists():
        return jsonify({"ok": True, "items": []})

    captions = load_captions(img_dir)

    items = []
    for p in sorted(img_dir.iterdir()):
        if p.is_file() and p.suffix.lower() in ALLOWED_IMAGE_EXTS:
            caption = captions.get(p.name)
            items.append({
                "caption": caption or "Dostluk, kalpten kalbe sessiz bir köprüdür.",
                "url": f"/static/img/{p.name}",
                "name": p.name,
            })

    return jsonify({"ok": True, "items": items})


@app.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    username = (data.get("username") or "").strip().lower()
    password = data.get("password") or ""

    global USERS
    USERS = load_users()
    user = USERS.get(username)
    if not user or user.get("pass") != password:
        return jsonify({"ok": False, "message": "Hatalı bilgiler! Lütfen tekrar dene."}), 401

    safe_user = {k: v for k, v in user.items() if k != "pass"}
    safe_user["name"] = username
    return jsonify({"ok": True, "user": safe_user})


@app.post("/password")
def change_password():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    current_pw = data.get("current") or ""
    new_pw = data.get("new") or ""

    global USERS
    USERS = load_users()
    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400
    if USERS[user].get("pass") != current_pw:
        return jsonify({"ok": False, "message": "Mevcut şifre yanlış."}), 401
    if not new_pw or len(new_pw) < 4 or len(new_pw) > 20:
        return jsonify({"ok": False, "message": "Yeni şifre 4-20 karakter olmalı."}), 400

    USERS[user]["pass"] = new_pw
    save_users(USERS)
    return jsonify({"ok": True})


def load_messages() -> list:
    if not MESSAGES_PATH.exists():
        return []
    try:
        return json.loads(MESSAGES_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return []


def save_messages(items: list) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    MESSAGES_PATH.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")


@app.get("/messages")
def get_messages():
    items = load_messages()
    return jsonify({"ok": True, "items": items})


@app.post("/messages")
def post_message():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    text = (data.get("text") or "").strip()

    if not name or not text:
        return jsonify({"ok": False, "message": "İsim ve mesaj gerekli."}), 400
    if len(name) > 40 or len(text) > 400:
        return jsonify({"ok": False, "message": "Mesaj çok uzun."}), 400

    items = load_messages()
    items.append({
        "name": name,
        "text": text,
        "ts": datetime.now(timezone.utc).isoformat(),
    })
    save_messages(items)
    return jsonify({"ok": True})


def load_todos() -> dict:
    if not TODOS_PATH.exists():
        return {}
    try:
        return json.loads(TODOS_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}


def save_todos(data: dict) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    TODOS_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def load_confession(path: Path) -> dict:
    if not path.exists():
        return {}
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}


def save_confession(path: Path, data: dict) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def load_thoughts() -> dict:
    if not THOUGHTS_PATH.exists():
        return {}
    try:
        return json.loads(THOUGHTS_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}


def save_thoughts(data: dict) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    THOUGHTS_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def load_pets() -> dict:
    if not PETS_PATH.exists():
        return {}
    try:
        return json.loads(PETS_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}


def save_pets(data: dict) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    PETS_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def load_plant() -> dict:
    if not PLANT_PATH.exists():
        return {}
    try:
        return json.loads(PLANT_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}


def save_plant(data: dict) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    PLANT_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def load_moods() -> dict:
    if not MOODS_PATH.exists():
        return {}
    try:
        return json.loads(MOODS_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}


def save_moods(data: dict) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    MOODS_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def load_wishlist() -> list:
    if not WISHLIST_PATH.exists():
        return []
    try:
        return json.loads(WISHLIST_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return []


def save_wishlist(items: list) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    WISHLIST_PATH.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")


def load_plans() -> list:
    if not PLANS_PATH.exists():
        return []
    try:
        return json.loads(PLANS_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return []


def save_plans(items: list) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    PLANS_PATH.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")


def load_bucketlist() -> list:
    if not BUCKETLIST_PATH.exists():
        return []
    try:
        return json.loads(BUCKETLIST_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return []


def save_bucketlist(items: list) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    BUCKETLIST_PATH.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")


@app.get("/todos")
def get_todos():
    user = (request.args.get("user") or "").strip().lower()
    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400

    data = load_todos()
    items = data.get(user, [])
    return jsonify({"ok": True, "items": items})


@app.post("/todos")
def add_todo():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    text = (data.get("text") or "").strip()

    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400
    if not text:
        return jsonify({"ok": False, "message": "Görev boş olamaz."}), 400
    if len(text) > 120:
        return jsonify({"ok": False, "message": "Görev çok uzun."}), 400

    todos = load_todos()
    items = todos.get(user, [])
    items.append({
        "text": text,
        "ts": datetime.now(timezone.utc).isoformat(),
    })
    todos[user] = items
    save_todos(todos)
    return jsonify({"ok": True})


@app.get("/confession")
def get_confession():
    owner = (request.args.get("owner") or "").strip().lower()
    reader = (request.args.get("reader") or "").strip().lower()
    password = request.args.get("password") or ""

    if owner not in USERS or reader not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400

    if owner == "yaren":
        path = CONFESSION_YAREN_PATH
        expected_reader = "erdem"
    elif owner == "erdem":
        path = CONFESSION_ERDEM_PATH
        expected_reader = "yaren"
    else:
        return jsonify({"ok": False, "message": "Geçersiz kapsül."}), 400

    data = load_confession(path)
    if not data:
        return jsonify({"ok": False, "message": "Kapsül henüz oluşturulmadı."}), 404

    if reader == owner:
        return jsonify({"ok": True, "text": data.get("text", ""), "has_capsule": True})

    if reader != expected_reader or password != data.get("password"):
        return jsonify({"ok": False, "message": "Şifre yanlış."}), 401

    return jsonify({"ok": True, "text": data.get("text", ""), "has_capsule": True})


@app.post("/confession")
def set_confession():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    text = (data.get("text") or "").strip()
    password = (data.get("password") or "").strip()

    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400
    if not text or not password:
        return jsonify({"ok": False, "message": "Metin ve şifre gerekli."}), 400
    if len(text) > 1200 or len(password) > 50:
        return jsonify({"ok": False, "message": "İçerik veya şifre çok uzun."}), 400

    path = CONFESSION_YAREN_PATH if user == "yaren" else CONFESSION_ERDEM_PATH
    payload = {
        "text": text,
        "password": password,
        "ts": datetime.now(timezone.utc).isoformat(),
    }
    save_confession(path, payload)
    return jsonify({"ok": True})


@app.get("/captions")
def get_captions():
    user = (request.args.get("user") or "").strip().lower()
    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400

    img_dir = Path(app.static_folder) / "img"
    if not img_dir.exists():
        return jsonify({"ok": True, "items": [], "used": False})

    captions = load_captions(img_dir)
    used = bool(load_captions_edit().get("erdem_used"))

    items = []
    for p in sorted(img_dir.iterdir()):
        if p.is_file() and p.suffix.lower() in ALLOWED_IMAGE_EXTS:
            items.append({
                "name": p.name,
                "caption": captions.get(p.name, ""),
            })

    return jsonify({"ok": True, "items": items, "used": used})


@app.post("/captions")
def update_captions():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    items = data.get("items") or []

    if user != "erdem":
        return jsonify({"ok": False, "message": "Sadece Erdem düzenleyebilir."}), 403

    edit_state = load_captions_edit()
    if edit_state.get("erdem_used"):
        return jsonify({"ok": False, "message": "Düzenleme hakkı kullanıldı."}), 403

    img_dir = Path(app.static_folder) / "img"
    if not img_dir.exists():
        return jsonify({"ok": False, "message": "Fotoğraf bulunamadı."}), 404

    safe = {}
    for item in items:
        name = (item.get("name") or "").strip()
        caption = (item.get("caption") or "").strip()
        if not name:
            continue
        if len(caption) > 200:
            return jsonify({"ok": False, "message": "Açıklama çok uzun."}), 400
        safe[name] = caption

    save_captions(img_dir, safe)
    edit_state["erdem_used"] = True
    edit_state["ts"] = datetime.now(timezone.utc).isoformat()
    save_captions_edit(edit_state)
    return jsonify({"ok": True})


@app.get("/thoughts")
def get_thoughts():
    user = (request.args.get("user") or "").strip().lower()
    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400

    data = load_thoughts()
    items = data.get(user, [])
    return jsonify({"ok": True, "items": items})


@app.post("/thoughts")
def add_thought():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    text = (data.get("text") or "").strip()

    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400
    if not text:
        return jsonify({"ok": False, "message": "Yazı boş olamaz."}), 400
    if len(text) > 300:
        return jsonify({"ok": False, "message": "Yazı çok uzun."}), 400

    thoughts = load_thoughts()
    items = thoughts.get(user, [])
    items.append({
        "text": text,
        "ts": datetime.now(timezone.utc).isoformat(),
    })
    thoughts[user] = items
    save_thoughts(thoughts)
    return jsonify({"ok": True})


@app.get("/pets")
def get_pets():
    data = load_pets()
    if not data:
        data = {
            "tursu": {"name": "Turşu", "type": "kedi", "last_fed": None, "history": []},
            "kurabis": {"name": "Kurabiş", "type": "tavşan", "last_fed": None, "history": []},
            "pasa": {"name": "Paşa", "type": "köpek", "last_fed": None, "history": []},
        }
        save_pets(data)
    return jsonify({"ok": True, "pets": data})


@app.post("/pets/feed")
def feed_pet():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    pet_id = (data.get("pet_id") or "").strip().lower()

    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400
    if pet_id not in {"tursu", "kurabis", "pasa"}:
        return jsonify({"ok": False, "message": "Geçersiz hayvan."}), 400

    pets = load_pets()
    if not pets:
        pets = {
            "tursu": {"name": "Turşu", "type": "kedi", "last_fed": None, "history": []},
            "kurabis": {"name": "Kurabiş", "type": "tavşan", "last_fed": None, "history": []},
            "pasa": {"name": "Paşa", "type": "köpek", "last_fed": None, "history": []},
        }

    now_ts = datetime.now(timezone.utc).isoformat()
    if pet_id in pets:
        pets[pet_id]["last_fed"] = now_ts
        history = pets[pet_id].get("history") or []
        history.append({
            "user": user,
            "ts": now_ts,
        })
        pets[pet_id]["history"] = history[-10:]
    save_pets(pets)
    return jsonify({"ok": True, "pets": pets})


@app.get("/plant")
def get_plant():
    data = load_plant()
    if not data:
        data = {
            "name": "Yaren",
            "last_watered": None,
        }
        save_plant(data)
    return jsonify({"ok": True, "plant": data})


@app.post("/plant/water")
def water_plant():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()

    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400

    plant = load_plant()
    if not plant:
        plant = {"name": "Yaren", "last_watered": None}

    now_ts = datetime.now(timezone.utc).isoformat()
    plant["last_watered"] = now_ts
    save_plant(plant)
    return jsonify({"ok": True, "plant": plant})


@app.get("/moods")
def get_moods():
    data = load_moods()
    return jsonify({"ok": True, "moods": data})


@app.post("/moods")
def set_mood():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    label = (data.get("label") or "").strip()
    emoji = (data.get("emoji") or "").strip()

    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400
    if not label or not emoji:
        return jsonify({"ok": False, "message": "Durum gerekli."}), 400
    if len(label) > 30 or len(emoji) > 8:
        return jsonify({"ok": False, "message": "Durum çok uzun."}), 400

    moods = load_moods()
    moods[user] = {
        "label": label,
        "emoji": emoji,
        "ts": datetime.now(timezone.utc).isoformat(),
    }
    save_moods(moods)
    return jsonify({"ok": True, "moods": moods})


@app.get("/wishlist")
def get_wishlist():
    items = load_wishlist()
    return jsonify({"ok": True, "items": items})


@app.post("/wishlist")
def add_wishlist_item():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    text = (data.get("text") or "").strip()

    if user != "yaren":
        return jsonify({"ok": False, "message": "Sadece Yaren ekleyebilir."}), 403
    if not text:
        return jsonify({"ok": False, "message": "İçerik boş olamaz."}), 400
    if len(text) > 120:
        return jsonify({"ok": False, "message": "İçerik çok uzun."}), 400

    items = load_wishlist()
    items.append({
        "id": datetime.now(timezone.utc).strftime("%Y%m%d%H%M%S%f"),
        "text": text,
        "ts": datetime.now(timezone.utc).isoformat(),
        "note": "",
        "note_by": "",
        "note_ts": None,
    })
    save_wishlist(items)
    return jsonify({"ok": True, "items": items})


@app.post("/wishlist/note")
def add_wishlist_note():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    item_id = (data.get("id") or "").strip()
    note = (data.get("note") or "").strip()

    if user != "erdem":
        return jsonify({"ok": False, "message": "Sadece Erdem not yazabilir."}), 403
    if not item_id or not note:
        return jsonify({"ok": False, "message": "Not gerekli."}), 400
    if len(note) > 160:
        return jsonify({"ok": False, "message": "Not çok uzun."}), 400

    items = load_wishlist()
    updated = False
    for item in items:
        if item.get("id") == item_id:
            item["note"] = note
            item["note_by"] = user
            item["note_ts"] = datetime.now(timezone.utc).isoformat()
            updated = True
            break
    if not updated:
        return jsonify({"ok": False, "message": "Öğe bulunamadı."}), 404

    save_wishlist(items)
    return jsonify({"ok": True, "items": items})


@app.get("/plans")
def get_plans():
    items = load_plans()
    return jsonify({"ok": True, "items": items})


@app.post("/plans")
def add_plan():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    text = (data.get("text") or "").strip()

    if user != "yaren":
        return jsonify({"ok": False, "message": "Sadece Yaren ekleyebilir."}), 403
    if not text:
        return jsonify({"ok": False, "message": "İçerik boş olamaz."}), 400
    if len(text) > 200:
        return jsonify({"ok": False, "message": "İçerik çok uzun."}), 400

    items = load_plans()
    items.append({
        "id": datetime.now(timezone.utc).strftime("%Y%m%d%H%M%S%f"),
        "text": text,
        "ts": datetime.now(timezone.utc).isoformat(),
        "note": "",
        "note_by": "",
        "note_ts": None,
    })
    save_plans(items)
    return jsonify({"ok": True, "items": items})


@app.post("/plans/note")
def add_plan_note():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    item_id = (data.get("id") or "").strip()
    note = (data.get("note") or "").strip()

    if user != "erdem":
        return jsonify({"ok": False, "message": "Sadece Erdem not yazabilir."}), 403
    if not item_id or not note:
        return jsonify({"ok": False, "message": "Not gerekli."}), 400
    if len(note) > 200:
        return jsonify({"ok": False, "message": "Not çok uzun."}), 400

    items = load_plans()
    updated = False
    for item in items:
        if item.get("id") == item_id:
            item["note"] = note
            item["note_by"] = user
            item["note_ts"] = datetime.now(timezone.utc).isoformat()
            updated = True
            break
    if not updated:
        return jsonify({"ok": False, "message": "Öğe bulunamadı."}), 404

    save_plans(items)
    return jsonify({"ok": True, "items": items})


@app.get("/bucketlist")
def get_bucketlist():
    done = request.args.get("done")
    items = load_bucketlist()
    if done is None:
        return jsonify({"ok": True, "items": items})
    want_done = done == "1"
    filtered = [item for item in items if bool(item.get("done")) == want_done]
    return jsonify({"ok": True, "items": filtered})


@app.post("/bucketlist")
def add_bucket_item():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    text = (data.get("text") or "").strip()

    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400
    if not text:
        return jsonify({"ok": False, "message": "İçerik boş olamaz."}), 400
    if len(text) > 160:
        return jsonify({"ok": False, "message": "İçerik çok uzun."}), 400

    items = load_bucketlist()
    items.append({
        "id": datetime.now(timezone.utc).strftime("%Y%m%d%H%M%S%f"),
        "text": text,
        "ts": datetime.now(timezone.utc).isoformat(),
        "done": False,
        "done_ts": None,
        "done_by": "",
    })
    save_bucketlist(items)
    return jsonify({"ok": True, "items": items})


@app.post("/bucketlist/complete")
def complete_bucket_item():
    data = request.get_json(silent=True) or {}
    user = (data.get("user") or "").strip().lower()
    item_id = (data.get("id") or "").strip()

    if user not in USERS:
        return jsonify({"ok": False, "message": "Geçersiz kullanıcı."}), 400
    if not item_id:
        return jsonify({"ok": False, "message": "Öğe gerekli."}), 400

    items = load_bucketlist()
    updated = False
    for item in items:
        if item.get("id") == item_id:
            item["done"] = True
            item["done_ts"] = datetime.now(timezone.utc).isoformat()
            item["done_by"] = user
            updated = True
            break
    if not updated:
        return jsonify({"ok": False, "message": "Öğe bulunamadı."}), 404

    save_bucketlist(items)
    return jsonify({"ok": True, "items": items})


if __name__ == "__main__":
    app.run(debug=True)
