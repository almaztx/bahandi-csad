export const Footer = () => {
    return (
        <footer className="bg-[#2c2c2c] text-white mt-12">
            <div className="container mx-auto px-4 sm:px-8 lg:px-16 py-10">
                <div className="flex justify-between items-start">
                    {/* Левая часть — логотип + копирайт и меню */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-20 lg:gap-32">
                        {/* Логотип и копирайт */}
                        <div className="pt-10">
                            <h2 className="text-2xl font-bold mb-3">BAHANDI</h2>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                © 2027 ТОО Баханди. Все права не защищены
                            </p>
                        </div>

                        {/* Меню "Компания" */}
                        <div>
                            <h3 className="font-semibold mb-3">Компания</h3>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li>
                                    <a
                                        href="#"
                                        className="hover:text-white transition"
                                    >
                                        Франшиза
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="hover:text-white transition"
                                    >
                                        Вакансии
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="hover:text-white transition"
                                    >
                                        Оферта
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="hover:text-white transition"
                                    >
                                        Политика конфиденциальности
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="hover:text-white transition"
                                    >
                                        Карта сайта
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div></div>
                </div>
            </div>
        </footer>
    );
};
