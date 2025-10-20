export const colorizeText = (input: string) => {
    const colorMap: any = {
        '^0': '#a5a5a5',
        '^1': '#fccbc7',
        '^2': '#b5dfb7',
        '^3': '#fffbd4',
        '^4': '#d3eafd',
        '^5': '#92dcfe',
        '^6': '#d88be5',
        '^7': 'white',
        '^8': '#ffcbbb',
        '^9': '#ebebeb'
    };

    let result = '';
    let color = null;

    for (const part of input.split(/(\^\d)/)) {
        if (colorMap[part]) {
            color = colorMap[part];
        } else {
            if (color) {
                result += `<span style="color:${color}">${part}</span>`;
            } else {
                result += part;
            };
        };
    };

    return result;
};

export const notify = (type: string, header: string, message: string) => {
	let container = document.getElementById('notification-container');
	if (!container) {
		container = document.createElement('div');
		container.id = 'notification-container';

		Object.assign(container.style, {
			position: 'fixed',
			top: '5rem',
			right: '1rem',
			zIndex: '9999',
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'flex-end',
			pointerEvents: 'none'
		});

		document.body.appendChild(container);
	};

	const alert = document.createElement('div');
	alert.className = `alert alert-${type} alert-dismissible fade`;
	alert.setAttribute('role', 'alert');
	alert.style.pointerEvents = 'auto';
    alert.style.marginBottom = '0.5rem';

	alert.innerHTML = `
		<strong>${header}</strong> ${message}
		<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="btn-close"></button>
	`;

	container.appendChild(alert);

	void alert.offsetWidth;
	alert.classList.add('show');

	setTimeout(() => {
		alert.classList.remove('show');
		alert.addEventListener('transitionend', () => {
			alert.remove();
		}, {
            once: true
        });
	}, 5000);
};

export const getServerTime = () => {
    return new Date(new Date().toLocaleString('en-US', {
        timeZone: 'America/New_York'
    })).getTime();
};

export const formatDate = (ms: number) => {
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZoneName: 'short'
    });

    let formatted = '';
    let timeZone = '';

    for (const part of formatter.formatToParts(new Date(ms))) {
        if (part.type == 'timeZoneName') {
            timeZone = part.value;
        } else {
            formatted += part.value;
        };
    };

    return `${formatted.trim()} (${timeZone})`;
};