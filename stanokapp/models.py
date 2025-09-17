from django.db import models
from django.core.validators import RegexValidator
from django.urls import reverse
from django.db import models
from django.urls import reverse
from django.utils.text import slugify

phone_regex = RegexValidator(
    regex=r'^\+?\d{9,20}$',
    message="Telefon raqamini to'g'ri kiriting. Masalan: +998901234567"
)

class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class Category(TimeStampedModel):
    name = models.CharField(max_length=200, unique=True)
    slug = models.SlugField(max_length=220, unique=True, blank=True)

    class Meta:
        ordering = ['name']
        verbose_name_plural = "Categories"

    def __str__(self):
        return self.name


class Product(models.Model):
    name = models.CharField(max_length=200, db_index=True)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    category = models.ForeignKey(
        Category,
        on_delete=models.SET_NULL,
        related_name='products',
        null=True,
        blank=True
    )
    image = models.ImageField(upload_to='images/products/', blank=True, null=True)
    price = models.DecimalField(max_digits=12, decimal_places=2)
    description = models.TextField(blank=True)
    features = models.JSONField(blank=True, null=True)
    stock = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    video_url = models.URLField(blank=True, null=True, help_text="YouTube video linkini kiriting")

    class Meta:
        ordering = ['-id']
        indexes = [
            models.Index(fields=['name']),
            models.Index(fields=['slug'])
        ]

    def __str__(self):
        return self.name

    def get_absolute_url(self):
        if self.slug:
            return reverse('product_detail', args=[str(self.pk)])

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class ProductImage(models.Model):

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='images'
    )
    image = models.ImageField(upload_to='images/products/extra/')

    def __str__(self):
        return f"{self.product.name} - Extra Image"
class Branch(TimeStampedModel):
    name = models.CharField(max_length=200)
    address = models.CharField(max_length=400)
    phone = models.CharField(validators=[phone_regex], max_length=20)
    email = models.EmailField(blank=True, null=True)
    is_active=models.BooleanField(default=True)
    class Meta:
        verbose_name = "Branch"
        verbose_name_plural = "Branches"

    def __str__(self):
        return f"{self.name} — {self.phone}"


class News(TimeStampedModel):
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    image = models.ImageField(upload_to='images/news/', blank=True, null=True)
    description = models.TextField()
    views = models.PositiveIntegerField(default=0)
    is_published = models.BooleanField(default=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title

    def get_absolute_url(self):
        return reverse('news_detail', args=[self.pk])


class Message(TimeStampedModel):
    title = models.CharField(max_length=100)
    phone = models.CharField(validators=[phone_regex], max_length=20, blank=True)
    email = models.EmailField(blank=True, null=True)
    message = models.TextField()
    is_read = models.BooleanField(default=False)


    def __str__(self):
        return self.title


class Gallery(models.Model):
    image = models.ImageField(upload_to='images/gallery/')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Image {self.pk}"

