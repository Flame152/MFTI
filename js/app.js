(() => {
	"use strict";
	function isWebp() {
		function testWebP(callback) {
			let webP = new Image;
			webP.onload = webP.onerror = function () {
				callback(webP.height == 2);
			};
			webP.src = "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA";
		}
		testWebP((function (support) {
			let className = support === true ? "webp" : "no-webp";
			document.documentElement.classList.add(className);
		}));
	}
	let addWindowScrollEvent = false;
	setTimeout((() => {
		if (addWindowScrollEvent) {
			let windowScroll = new Event("windowScroll");
			window.addEventListener("scroll", (function (e) {
				document.dispatchEvent(windowScroll);
			}));
		}
	}), 0);
	//Плавный скрол к блоку
	document.querySelectorAll("a[href^='#scroll']").forEach(link => {
		link.addEventListener("click", function (e) {
			e.preventDefault();
			let href = this.getAttribute("href").substring(1);
			const scrollTarget = document.getElementById(href);
			const topOffset = -30;
			// const topOffset = 0; // если не нужен отступ сверху
			const elementPosition = scrollTarget.getBoundingClientRect().top;
			const offsetPosition = elementPosition - topOffset;

			window.scrollBy({
				top: offsetPosition,
				behavior: "smooth"
			});
		});
	})

	//при клике на подменю
	const menuItems = document.querySelectorAll('.dropdown-menu');

	menuItems.forEach(item => {
		const submenu = item.querySelector('.dropdown-menu__list');
		if (submenu) {
			item.addEventListener('click', function (e) {
				e.stopPropagation();
				submenu.classList.toggle('show');
			});
		}
	});
	document.addEventListener('mouseout', function () {
		document.querySelectorAll('.dropdown-menu__list').forEach(submenu => {
			submenu.classList.remove('show');
		});
	});

	//Слайдер
	//<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
	//<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css">
	function initSliders() {
		// Перечень слайдеров
		// Проверяем, есть ли слайдер на стронице
		if (document.querySelector('.reviews-main__slider')) { // Указываем скласс нужного слайдера
			// Создаем слайдер
			new Swiper('.reviews-main__slider', { // Указываем скласс нужного слайдера
				// Подключаем модули слайдера
				// для конкретного случая
				slidesPerView: 1,
				spaceBetween: 20,
				autoHeight: true,
				speed: 1100,
				loop: true,
				pagination: {
					el: '.reviews-main__pagination',
					clickable: true,
				},
				// Кнопки "влево/вправо"
				navigation: {
					prevEl: '.reviews-main__btn-prev',
					nextEl: '.reviews-main__btn-next',
				},
				// Брейкпоинты
				breakpoints: {
					768: {
						spaceBetween: 20,
					},
					992: {
						slidesPerView: 1,
					},
					1200: {
						slidesPerView: 2,
						spaceBetween: 30,
						autoHeight: true,
					},
					1400: {
						slidesPerView: 2,
						spaceBetween: 70,
					},
				},
			});
		}

		//преподаватели и эксперты
		if (document.querySelector('.tabs-cards__slider')) { // Указываем скласс нужного слайдера
			// Создаем слайдер
			new Swiper('.tabs-cards__slider', { // Указываем скласс нужного слайдера
				// Подключаем модули слайдера
				// для конкретного случая
				slidesPerView: 1,
				spaceBetween: 20,
				autoHeight: true,
				speed: 1100,
				loop: true,
				pagination: {
					el: '.tabs-cards__pagination',
					clickable: true,
				},
				// Кнопки "влево/вправо"
				navigation: {
					prevEl: '.tabs-cards__btn-prev',
					nextEl: '.tabs-cards__btn-next',
				},
			});
		}
	}
	window.addEventListener("load", function (e) {
		// Запуск инициализации слайдеров
		initSliders();
	});

	//tabs
	//о программе
	document.querySelectorAll('.program-tab').forEach((item) => {
		item.addEventListener('click', function (e) {
			e.preventDefault();
			const id = e.target.getAttribute('href').replace('/', '');

			document.querySelectorAll('.program-tab').forEach(
				(child) => child.classList.remove('active-tabs-program')
			);
			document.querySelectorAll('.tabs-cards__card').forEach(
				(child) => child.classList.remove('active-tabs-program')
			);

			item.classList.add('active-tabs-program');
			document.getElementById(id).classList.add('active-tabs-program');

		});
	});

	//преподаватели и эксперты
	document.querySelectorAll('.staff-tab').forEach((item) => {
		item.addEventListener('click', function (e) {
			e.preventDefault();
			const id = e.target.getAttribute('href').replace('/', '');

			document.querySelectorAll('.staff-tab').forEach(
				(child) => child.classList.remove('active-tab-staff')
			);
			document.querySelectorAll('.tabs-cards__card').forEach(
				(child) => child.classList.remove('active-tab-staff')
			);

			item.classList.add('active-tab-staff');
			document.getElementById(id).classList.add('active-tab-staff');

		});
	});

	//Учебный план
	document.querySelectorAll('.curriculum-tabs__tab').forEach((item) => {
		item.addEventListener('click', function (e) {
			e.preventDefault();
			const id = e.target.getAttribute('href').replace('/', '');

			document.querySelectorAll('.curriculum-tabs__tab').forEach(
				(child) => child.classList.remove('curriculum-tab-active')
			);
			document.querySelectorAll('.curriculum-tabs__body').forEach(
				(child) => child.classList.remove('curriculum-tab-active')
			);

			item.classList.add('curriculum-tab-active');
			document.getElementById(id).classList.add('curriculum-tab-active');

		});
	});

	const titleFirst = document.querySelector('.curriculum-tabs__title-first');
	const titleSecond = document.querySelector('.curriculum-tabs__title-second');
	document.querySelectorAll('.tab-first').forEach((e) => {
		e.addEventListener('click', ((i) => {
			titleFirst.classList.add('tab-title-active');
			titleSecond.classList.remove('tab-title-active');
		}));
	});

	document.querySelectorAll('.tab-second').forEach((e) => {
		e.addEventListener('click', ((i) => {
			titleSecond.classList.add('tab-title-active');
			titleFirst.classList.remove('tab-title-active');
		}));
	});
	//tabs - end

	//tabs выпадающий для мобилы
	document.querySelectorAll('.tabs-nav').forEach(function (dropDownWrapper) {

		const doropDownBtn = dropDownWrapper.querySelector('.tabs-nav__dropdown-button');
		const doropDownList = dropDownWrapper.querySelector('.tabs-nav__dropdown-list');
		const doropDownListItem = doropDownList.querySelectorAll('.tabs-nav__dropdown-list-item');

		//Клик по кнопке. Открыть закрыть список
		doropDownBtn.addEventListener('click', function () {
			doropDownList.classList.toggle('tabs-nav__dropdown-list-active');
			this.classList.toggle('tabs-nav__dropdown-button-active');
		});

		//Выбор элемента списка. Запомнить выбранное значение. Закрыть список
		doropDownListItem.forEach(function (listItem) {
			listItem.addEventListener('click', function (e) {
				e.stopPropagation();
				doropDownBtn.innerText = this.innerText;
				doropDownBtn.focus();
				doropDownList.classList.remove('tabs-nav__dropdown-list-active');
				doropDownBtn.classList.remove('tabs-nav__dropdown-button-active');
			})
		})

		//Клик снаружи закрыть
		document.addEventListener('click', function (e) {
			if (e.target !== doropDownBtn) {
				doropDownBtn.classList.remove('tabs-nav__dropdown-button-active');
				doropDownList.classList.remove('tabs-nav__dropdown-list-active');
			}
		})

		//нажатие на Tab or Escape. Закрыть список
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Tab' || e.key === 'Escape') {
				doropDownBtn.classList.remove('tabs-nav__dropdown-button-active');
				doropDownList.classList.remove('tabs-nav__dropdown-list-active');
			}
		})
	});
	//tabs выпадающий для мобилы- end
	window["FLS"] = true;
	isWebp();
})();