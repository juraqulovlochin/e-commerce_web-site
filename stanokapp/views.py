from django.shortcuts import render, get_object_or_404
from django.views.generic import ListView, DetailView
from .models import Product, News, Branch, Gallery, Category
from .forms import MessageContactForm
from django.shortcuts import redirect
from django.core.serializers import serialize
from django.shortcuts import render, redirect
from .models import Product, News, Branch, Gallery, Category
from os import getenv
from dotenv import load_dotenv
from django.shortcuts import render, redirect
from django.contrib import messages
from .forms import MessageContactForm
from .models import Product, Category, News, Gallery
import asyncio
from aiogram import Bot
import json



load_dotenv()




def index(request):
    products = Product.objects.filter(is_active=True)[:6]
    news_list = News.objects.filter(is_published=True)[:3]
    branches = Branch.objects.filter(is_active=True)[:3]
    gallery = Gallery.objects.filter(is_active=True)[:3]
    categories = Category.objects.all()

    if request.method == "POST":
        form = MessageContactForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect("index")
    else:
        form = MessageContactForm()

    context = {
        "products": products,
        "news_list": news_list,
        "branches": branches,
        "gallery": gallery,
        "categories": categories,
        "categories_json": serialize('json', categories, fields=('slug', 'name')),
        "products_json": serialize('json', products, fields=('id', 'name', 'price', 'description', 'category')),
    }
    return render(request, "index.html", context)


class ProductDetailView(DetailView):
    model = Product
    template_name = "product_detail.html"
    context_object_name = "product"
    slug_field = "slug"
    slug_url_kwarg = "slug"


class NewsDetailView(DetailView):
    model = News
    template_name = "news_detail.html"
    context_object_name = "news"
    pk_url_kwarg = "pk"

    def get_object(self, queryset=None):
        obj = super().get_object(queryset)
        obj.views += 1
        obj.save(update_fields=["views"])
        return obj


async def send_telegram_message(message_id, title, phone, email, message_text):
    TELEGRAM_BOT_TOKEN = getenv('TELEGRAM_BOT_TOKEN')
    TELEGRAM_CHAT_ID = getenv('TELEGRAM_CHAT_ID')
    bot = Bot(token=TELEGRAM_BOT_TOKEN)

    telegram_message = (
        f"Yangi xabar:\n"
        f"{message_id}-sonli Yangi murojat kelib tushdi\n"
        f"Ism: {title}\n"
        f"Telefon: {phone}\n"
        f"Email: {email}\n"
        f"Xabar: {message_text}"
    )

    try:
        await bot.send_message(chat_id=TELEGRAM_CHAT_ID, text=telegram_message)
        await bot.session.close()
        return True
    except Exception as e:
        print(f"Telegram xabar yuborishda xato: {e}")
        return False


def contact_form(request):
    products = Product.objects.filter(is_active=True)[:6]
    news_list = News.objects.filter(is_published=True)[:3]
    branches = Branch.objects.filter(is_active=True)[:3]
    gallery = Gallery.objects.filter(is_active=True)[:3]
    categories = Category.objects.all()

    context = {
        "form": MessageContactForm(),
        "products": products,
        "news_list": news_list,
        "branches": branches,
        "gallery": gallery,
        "categories": categories,
    }

    if request.method == "POST":
        form = MessageContactForm(request.POST)
        if form.is_valid():
            saved_message = form.save()

            # Forma ma'lumotlari
            title = form.cleaned_data["title"]
            phone = form.cleaned_data["phone"]
            email = form.cleaned_data["email"]
            message_text = form.cleaned_data["message"]
            message_id = saved_message.id

            try:
                success = asyncio.run(
                    send_telegram_message(message_id, title, phone, email, message_text)
                )
            except Exception as e:
                print("❌ Telegram yuborishda xato:", e)
                success = False

            if success:
                messages.success(request, "❌ Xabar muvaffaqiyatli yuborildi!")
            else:
                messages.error(request, "❌ Telegramga yuborishda muammo bo‘ldi.")

            context["form"] = MessageContactForm()  # forma qaytadan bo‘sh holatda chiqadi
            return render(request, "index.html", context)

        else:
            messages.error(request, "❌ Forma ma'lumotlari xato!")
            context["form"] = form

    return render(request, "index.html", context)