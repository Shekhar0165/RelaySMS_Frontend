import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind classes with clsx
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

/**
 * Copy text to clipboard with fallback
 */
export async function copyToClipboard(text: string): Promise<boolean> {
    try {
        await navigator.clipboard.writeText(text)
        return true
    } catch {
        // Fallback for older browsers
        const textArea = document.createElement('textarea')
        textArea.value = text
        textArea.style.position = 'fixed'
        textArea.style.left = '-999999px'
        document.body.appendChild(textArea)
        textArea.select()
        try {
            document.execCommand('copy')
            return true
        } catch {
            return false
        } finally {
            document.body.removeChild(textArea)
        }
    }
}

/**
 * Format date for display
 */
export function formatDate(date: string | Date): string {
    return new Date(date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })
}

/**
 * Format relative time (e.g., "2 minutes ago")
 */
export function formatRelativeTime(date: string | Date): string {
    const now = new Date()
    const then = new Date(date)
    const seconds = Math.floor((now.getTime() - then.getTime()) / 1000)

    if (seconds < 60) return 'Just now'
    if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`
    return `${Math.floor(seconds / 86400)} days ago`
}

/**
 * Mask sensitive strings (e.g., API keys)
 */
export function maskString(str: string | undefined | null, visibleChars: number = 4): string {
    if (!str) return '••••••••'
    if (str.length <= visibleChars * 2) return str
    return `${str.slice(0, visibleChars)}${'•'.repeat(8)}${str.slice(-visibleChars)}`
}

/**
 * Mask phone number for logs
 */
export function maskPhoneNumber(phone: string): string {
    if (phone.length < 4) return '••••'
    return `${'•'.repeat(phone.length - 4)}${phone.slice(-4)}`
}
