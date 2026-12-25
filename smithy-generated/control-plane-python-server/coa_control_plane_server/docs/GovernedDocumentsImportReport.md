# GovernedDocumentsImportReport

The all-or-nothing raw-document import result against the selected approved source.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**imported** | **float** | The number of objects durably imported. | 
**refused** | **List[object]** | Objects refused; empty on successful all-or-nothing imports. | 

## Example

```python
from coa_control_plane_server.models.governed_documents_import_report import GovernedDocumentsImportReport

# TODO update the JSON string below
json = "{}"
# create an instance of GovernedDocumentsImportReport from a JSON string
governed_documents_import_report_instance = GovernedDocumentsImportReport.from_json(json)
# print the JSON string representation of the object
print(GovernedDocumentsImportReport.to_json())

# convert the object into a dict
governed_documents_import_report_dict = governed_documents_import_report_instance.to_dict()
# create an instance of GovernedDocumentsImportReport from a dict
governed_documents_import_report_from_dict = GovernedDocumentsImportReport.from_dict(governed_documents_import_report_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


