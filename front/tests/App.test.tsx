import { MantineProvider } from '@mantine/core';
import { render, screen } from '@testing-library/react'
import App from '../src/App'

test('Print Hello World', () => {
    render(
        <MantineProvider>
                <App />
            </MantineProvider>
    )
    expect(screen.getByText('Hello World')).toBeInTheDocument()
})
