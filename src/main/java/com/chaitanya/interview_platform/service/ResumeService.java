package com.chaitanya.interview_platform.service;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@Service
public class ResumeService {

    public String uploadResume(
            MultipartFile file) {

        if (file == null || file.isEmpty()) {

            throw new RuntimeException(
                    "Resume file is empty"
            );
        }

        try {

            PDDocument document =
                    Loader.loadPDF(
                            file.getBytes()
                    );

            PDFTextStripper stripper =
                    new PDFTextStripper();

            String resumeText =
                    stripper.getText(document);

            document.close();

            return resumeText;

        } catch (IOException e) {

            throw new RuntimeException(
                    "Failed to read PDF: "
                            + e.getMessage()
            );
        }
    }
}