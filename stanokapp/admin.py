from django.contrib import admin
from .models import Category, Product, Branch, News, Message, Gallery, ProductImage


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "created_at", "updated_at")
    prepopulated_fields = {"slug": ("name",)}


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'price', 'is_active')
    list_filter = ('category', 'is_active')
    prepopulated_fields = {'slug': ('name',)}
    inlines = [ProductImageInline]



@admin.register(Branch)
class BranchAdmin(admin.ModelAdmin):
    list_display = ("name", "phone", "email", "created_at")


@admin.register(News)
class NewsAdmin(admin.ModelAdmin):
    list_display = ("title", "views", "is_published", "created_at")
    list_filter = ("is_published",)
    search_fields = ("title", "description")
    prepopulated_fields = {"slug": ("title",)}


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ("title", "phone", "email", "is_read", "created_at")
    list_filter = ("is_read",)
    search_fields = ("title", "message")


@admin.register(Gallery)
class GalleryAdmin(admin.ModelAdmin):
    list_display = ("id", "is_active", "created_at")
