class EventsPlugin {
    async activate(api) {
        this.api = api;

        api.log('Ładowanie pluginu Imprezy i eksport');

        this.registerNavigation();
        this.registerSettings();

        api.log('Plugin Imprezy i eksport załadowany');
    }

    async deactivate(api) {
        api.log('Plugin Imprezy i eksport wyłączony');
    }

    registerNavigation() {
        this.api.navigation.register([
            {
                id: 'events.export',
                title: 'Eksport na imprezę',
                to: '/export',
                icon: 'mdi-file-export',
                section: 'main',
                order: 20,
            },
        ]);
    }

    registerSettings() {
        this.api.settings.register([
            {
                key: 'event_catalog_urls',
                label: 'Adresy URL katalogów imprez modelarskich — jeden URL na linię',
                type: 'textarea',
            },
        ]);
    }
}

export default new EventsPlugin();