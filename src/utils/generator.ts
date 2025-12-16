import { SignatureData } from '../types';
import { ICONS } from './icons';

export const generateHtml = (data: SignatureData): string => {
  // 20px is a good size for signature icons
  const iconSize = 20; 
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Signature - ${data.name}</title>
    <style>
        body, table, td, p, a, li, blockquote {
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
        }
        body { margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; }
        table { border-collapse: collapse !important; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { display: block; border: 0; outline: none; text-decoration: none; }
    </style>
</head>
<body>

<table width="600" border="0" cellpadding="0" cellspacing="0" class="main-table">
    
    <tr>
        <td width="160" valign="top" align="center" style="padding-right: 15px; padding-top: 5px;">
            <img src="${data.profileImage}" 
                 alt="${data.name}" width="140" 
                 style="display: block; width: 140px; height: auto; border: 0;">
            
            <div style="height: 15px; font-size: 15px; line-height: 15px;">&nbsp;</div>
            
            <img src="${data.logoImage}" 
                 alt="Superstaff" width="110" 
                 style="display: block; width: 110px; height: auto; border: 0;">
        </td>

        <td valign="top" style="border-left: 1px solid #c41e3a; padding-left: 20px; padding-top: 5px;">
            <table width="100%" border="0" cellpadding="0" cellspacing="0">

                <tr>
                    <td style="font-family: Arial, sans-serif; font-size: 20px; font-weight: bold; color: #000000; padding-bottom: 5px;">
                        ${data.name}
                    </td>
                </tr>

                <tr>
                    <td style="font-family: Arial, sans-serif; font-size: 16px; color: #000000; padding-bottom: 2px;">
                        ${data.jobTitle}
                    </td>
                </tr>

                <tr>
                    <td style="font-family: Arial, sans-serif; font-size: 14px; color: #000000; padding-bottom: 15px;">
                        ${data.department} <span style="color: #000000;">|</span> SuperStaff
                    </td>
                </tr>

                <tr>
                    <td>
                        <table border="0" cellpadding="0" cellspacing="0">

                            <!-- Phone -->
                            <tr>
                                <td width="30" valign="top" style="padding-bottom: 5px; padding-top: 2px;">
                                    <img src="${ICONS.phone}" width="${iconSize}" height="${iconSize}" alt="Phone" style="display: block; width: ${iconSize}px; height: ${iconSize}px; border: 0;">
                                </td>
                                <td valign="top" style="font-family: Arial, sans-serif; font-size: 14px; color: #444444; padding-bottom: 5px;">
                                    ${data.phone}
                                </td>
                            </tr>

                            <!-- Email -->
                            <tr>
                                <td width="30" valign="top" style="padding-bottom: 5px; padding-top: 2px;">
                                    <img src="${ICONS.emailSolid}" width="${iconSize}" height="${iconSize}" alt="Email" style="display: block; width: ${iconSize}px; height: ${iconSize}px; border: 0;">
                                </td>
                                <td valign="top" style="font-family: Arial, sans-serif; font-size: 14px; color: #444444; padding-bottom: 5px;">
                                    <a href="mailto:${data.email}" style="color: #444444; text-decoration: none;">
                                        ${data.email}
                                    </a>
                                </td>
                            </tr>

                            <!-- Website -->
                            <tr>
                                <td width="30" valign="top" style="padding-bottom: 5px; padding-top: 2px;">
                                    <img src="${ICONS.website}" width="${iconSize}" height="${iconSize}" alt="Web" style="display: block; width: ${iconSize}px; height: ${iconSize}px; border: 0;">
                                </td>
                                <td valign="top" style="font-family: Arial, sans-serif; font-size: 14px; color: #444444; padding-bottom: 5px;">
                                    <a href="https://${data.website.replace(/^https?:\/\//, '')}" style="color: #444444; text-decoration: none;">${data.website}</a>
                                </td>
                            </tr>

                            <!-- Address -->
                            <tr>
                                <td width="30" valign="top" style="padding-top: 2px;">
                                    <img src="${ICONS.pin}" width="${iconSize}" height="${iconSize}" alt="Location" style="display: block; width: ${iconSize}px; height: ${iconSize}px; border: 0;">
                                </td>
                                <td valign="top" style="font-family: Arial, sans-serif; font-size: 14px; color: #444444;">
                                    ${data.address}
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>

            </table>
        </td>
    </tr>

    <tr>
        <td colspan="2" style="padding-top: 20px;">
            <a href="https://superstaff.com" style="text-decoration: none;">
                <img src="${data.bannerImage}" 
                     alt="Your business is in good hands" width="600" 
                     style="display: block; width: 100%; max-width: 600px; height: auto; border-radius: 10px;">
            </a>
        </td>
    </tr>
</table>

</body>
</html>`;
};